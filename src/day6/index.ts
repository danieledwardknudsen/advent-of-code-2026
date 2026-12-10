import Solution from "../lib/Solution";

type Node = {
    id: string,
    specifiedNeighbors: string[]
}



class Day6Solution extends Solution<
    Node[],
    string,
    { debug?: boolean; }
> {
    parseInput(input: string): Node[] {
        const explicitNodes = input.split("\n").map(s => {
            const [id, specifiedNeighborsRaw] = s.split("-");
            const specifiedNeighbors = specifiedNeighborsRaw?.split(",");
            return { id: id!, specifiedNeighbors: specifiedNeighbors! }
        })
        const allNeighborNodes = new Set(explicitNodes.flatMap(node => node.specifiedNeighbors));
        const implicitNodes = [...allNeighborNodes].filter(node => !explicitNodes.find((other) => other.id === node));
        console.log({ explicitNodes, allNeighborNodes, implicitNodes })
        return explicitNodes.concat([...implicitNodes].map(n => { return { id: n, specifiedNeighbors: [] } }));
    }
    drawNodes(nodes: Node[]): Node[][] {
        const edgeSize = Math.sqrt(nodes.length);
        const matrix: (Node | string)[][] = [];
        Array.from({ length: edgeSize }).forEach(_ => {
            matrix.push(Array.from({ length: edgeSize }).map(_ => ""))
        })
        let remaining = [...nodes];
        const corners = nodes.filter(n => {
            const pointingToThisNode = nodes.filter(other => other.specifiedNeighbors.includes(n.id));
            return (n.specifiedNeighbors.length + pointingToThisNode.length === 2)
        });
        const firstCorner = corners[0]!;
        matrix[0]![0] = firstCorner;
        Array.from({ length: edgeSize }).forEach((_, ridx) => {
            Array.from({ length: edgeSize }).forEach((_, cidx) => {
                const neighbors: [number, number, string][] = [];
                if (cidx > 0) {
                    neighbors.push([ridx, cidx - 1, 'l']);
                }
                if (ridx > 0) {
                    neighbors.push([ridx - 1, cidx, 'u'])
                }
                if (cidx < edgeSize - 1) {
                    neighbors.push([ridx, cidx + 1, 'r']);
                }
                if (ridx < edgeSize - 1) {
                    neighbors.push([ridx + 1, cidx, 'd'])
                }
                this.debug("neighbors", { neighbors, ridx, cidx })
                const node = remaining.find(node => {
                    return neighbors.every(neighbor => {
                        const neighborNode = matrix[neighbor[0]]![neighbor[1]]
                        if (!neighborNode || typeof neighborNode === "string") {
                            return true;
                        }

                        return node.specifiedNeighbors.includes(neighborNode.id) || neighborNode.specifiedNeighbors.includes(node.id)
                    })
                });
                if (!node) {
                    this.debug("couldn't find a valid node", { matrix: this.printMatrix(matrix) });
                    throw new Error("no valid node");
                }
                matrix[ridx]![cidx] = node;
                remaining = remaining.filter(n => n.id !== node.id);
                this.debug("matrix: \n" + this.printMatrix(matrix));
            });
        })
        return matrix as Node[][];
    }
    printMatrix(matrix: (Node | string)[][]): string {
        return matrix.map(r => r.map(c => typeof c === 'string' ? c : c?.id).join("--")).join("\n");
    }
    solution(
        input: Node[],
        opts: { debug?: boolean },
    ): string {
        const matrix = this.drawNodes(input);
        const middleIndex = Math.ceil(matrix.length / 2);
        return matrix[middleIndex]![middleIndex]!.id;
    }
    sampleTests = [{
        input: `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`, expectedOutput: "6", opts: { debug: true }
    }];
    realInput: string = "";
    part1Opts = {
    };
    part2Opts = {
    };
}

new Day6Solution().run();