import { AudioNodeBase, AudioNodeType, NodeConnection } from '../types';

/**
 * AudioGraph - Manages the signal flow graph of audio nodes
 * Handles node creation, connection, disconnection, and topological sorting
 */
export class AudioGraph {
  private nodes: Map<string, AudioNodeBase> = new Map();
  private connections: NodeConnection[] = [];
  private context: AudioContext;

  constructor(context: AudioContext) {
    this.context = context;
  }

  /**
   * Add a node to the graph
   */
  addNode(node: AudioNodeBase): AudioNodeBase {
    if (this.nodes.has(node.id)) {
      throw new Error(`Node with id ${node.id} already exists`);
    }
    this.nodes.set(node.id, node);
    return node;
  }

  /**
   * Remove a node from the graph
   */
  removeNode(nodeId: string): void {
    const node = this.nodes.get(nodeId);
    if (!node) return;

    // Remove all connections involving this node
    this.connections = this.connections.filter(
      (conn) => conn.from !== nodeId && conn.to !== nodeId
    );

    // Disconnect audio nodes
    if (node.audioNode) {
      node.audioNode.disconnect();
    }

    this.nodes.delete(nodeId);
  }

  /**
   * Get a node by ID
   */
  getNode(nodeId: string): AudioNodeBase | undefined {
    return this.nodes.get(nodeId);
  }

  /**
   * Get all nodes
   */
  getAllNodes(): AudioNodeBase[] {
    return Array.from(this.nodes.values());
  }

  /**
   * Connect two nodes
   */
  connect(
    fromNodeId: string,
    toNodeId: string,
    fromPort: string = 'output',
    toPort: string = 'input'
  ): void {
    const fromNode = this.nodes.get(fromNodeId);
    const toNode = this.nodes.get(toNodeId);

    if (!fromNode || !toNode) {
      throw new Error('Cannot connect: one or both nodes not found');
    }

    // Validate connection types
    if (!this.validateConnection(fromNode, toNode, fromPort, toPort)) {
      throw new Error('Invalid connection: incompatible port types');
    }

    // Check for cycles (would create feedback loop)
    if (this.wouldCreateCycle(fromNodeId, toNodeId)) {
      throw new Error('Cannot connect: would create a cycle');
    }

    // Create connection record
    const connection: NodeConnection = {
      from: fromNodeId,
      to: toNodeId,
      fromPort,
      toPort,
    };

    this.connections.push(connection);

    // Connect actual audio nodes
    if (fromNode.audioNode && toNode.audioNode) {
      try {
        fromNode.audioNode.connect(toNode.audioNode);
      } catch (error) {
        console.error('Failed to connect audio nodes:', error);
        // Remove the connection we just added
        this.connections.pop();
        throw error;
      }
    }
  }

  /**
   * Disconnect two nodes
   */
  disconnect(fromNodeId: string, toNodeId: string): void {
    const fromNode = this.nodes.get(fromNodeId);
    const toNode = this.nodes.get(toNodeId);

    if (!fromNode || !toNode) return;

    // Remove connection record
    this.connections = this.connections.filter(
      (conn) => !(conn.from === fromNodeId && conn.to === toNodeId)
    );

    // Disconnect audio nodes
    if (fromNode.audioNode && toNode.audioNode) {
      try {
        fromNode.audioNode.disconnect(toNode.audioNode);
      } catch (error) {
        console.error('Failed to disconnect audio nodes:', error);
      }
    }
  }

  /**
   * Get all connections
   */
  getConnections(): NodeConnection[] {
    return [...this.connections];
  }

  /**
   * Validate if connection is allowed between two nodes
   */
  private validateConnection(
    fromNode: AudioNodeBase,
    toNode: AudioNodeBase,
    fromPort: string,
    toPort: string
  ): boolean {
    // Find port definitions
    const outputPort = fromNode.outputs.find((p) => p.name === fromPort);
    const inputPort = toNode.inputs.find((p) => p.name === toPort);

    if (!outputPort || !inputPort) return false;

    // Check if port types are compatible
    return outputPort.type === inputPort.type;
  }

  /**
   * Check if connecting fromNode to toNode would create a cycle
   */
  private wouldCreateCycle(fromNodeId: string, toNodeId: string): boolean {
    // BFS to check if there's already a path from toNode to fromNode
    const visited = new Set<string>();
    const queue = [toNodeId];

    while (queue.length > 0) {
      const current = queue.shift()!;
      if (current === fromNodeId) {
        return true; // Found a path back, would create cycle
      }

      if (visited.has(current)) continue;
      visited.add(current);

      // Add all nodes that current connects to
      const outgoing = this.connections.filter((c) => c.from === current);
      for (const conn of outgoing) {
        queue.push(conn.to);
      }
    }

    return false;
  }

  /**
   * Get topologically sorted nodes (for processing order)
   */
  getTopologicalSort(): AudioNodeBase[] {
    const sorted: AudioNodeBase[] = [];
    const visited = new Set<string>();
    const visiting = new Set<string>();

    const visit = (nodeId: string): void => {
      if (visited.has(nodeId)) return;
      if (visiting.has(nodeId)) {
        throw new Error('Cycle detected in graph');
      }

      visiting.add(nodeId);

      // Visit all nodes this one depends on (inputs)
      const incoming = this.connections.filter((c) => c.to === nodeId);
      for (const conn of incoming) {
        visit(conn.from);
      }

      visiting.delete(nodeId);
      visited.add(nodeId);

      const node = this.nodes.get(nodeId);
      if (node) {
        sorted.push(node);
      }
    };

    // Visit all nodes
    for (const nodeId of this.nodes.keys()) {
      visit(nodeId);
    }

    return sorted;
  }

  /**
   * Export graph to JSON
   */
  toJSON(): object {
    return {
      nodes: Array.from(this.nodes.values()).map((node) => ({
        id: node.id,
        type: node.type,
        name: node.name,
        parameters: node.parameters,
        position: node.position,
      })),
      connections: this.connections,
    };
  }

  /**
   * Clear the entire graph
   */
  clear(): void {
    // Disconnect all nodes
    for (const node of this.nodes.values()) {
      if (node.audioNode) {
        node.audioNode.disconnect();
      }
    }

    this.nodes.clear();
    this.connections = [];
  }
}
