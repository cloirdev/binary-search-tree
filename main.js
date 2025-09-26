export const Node = (data) => {
  return {
    data: data,
    left: null,
    right: null,
  };
};

export const buildTree = (array) => {
  const uniqueSortedArray = [...new Set(array)].sort((a, b) => a - b);

  const build = (arr, start, end) => {
    if (start > end) {
      return null;
    }

    const mid = Math.floor((start + end) / 2);
    const root = Node(arr[mid]);

    root.left = build(arr, start, mid - 1);
    root.right = build(arr, mid + 1, end);

    return root;
  };

  return build(uniqueSortedArray, 0, uniqueSortedArray.length - 1);
};

export const Tree = (array) => {
  let root = null;

  const initializeTree = (arr) => {
    root = buildTree(arr);
  };

  initializeTree(array);

  const prettyPrint = (node, prefix = "", isLeft = true) => {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
    }
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    if (node.left !== null) {
      prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  };

  const find = (value, node = root) => {
    if (node === null || node.data === value) {
      return node;
    }

    if (value < node.data) {
      return find(value, node.left);
    }

    return find(value, node.right);
  };

  const insert = (value, node = root) => {
    if (root === null) {
      root = Node(value);
      return root;
    }

    if (node === null) {
      return Node(value);
    }

    if (value < node.data) {
      node.left = insert(value, node.left);
    } else if (value > node.data) {
      node.right = insert(value, node.right);
    }

    return node;
  };

  const deleteItem = (value, node = root) => {
    if (node === null) {
      return null;
    }

    if (value < node.data) {
      node.left = deleteItem(value, node.left);
    } else if (value > node.data) {
      node.right = deleteItem(value, node.right);
    } else {
      if (node.left === null) {
        return node.right;
      } else if (node.right === null) {
        return node.left;
      }

      let temp = node.right;
      while (temp.left !== null) {
        temp = temp.left;
      }

      node.data = temp.data;

      node.right = deleteItem(temp.data, node.right);
    }

    return node;
  };

  const levelOrderForEach = (callback) => {
    if (!callback) throw new Error("A callback function is required.");
    if (root === null) return;

    const queue = [root];
    while (queue.length > 0) {
      const node = queue.shift();
      callback(node);

      if (node.left !== null) {
        queue.push(node.left);
      }
      if (node.right !== null) {
        queue.push(node.right);
      }
    }
  };

  const inOrderForEach = (callback, node = root) => {
    if (!callback) throw new Error("A callback function is required.");
    if (node === null) return;

    inOrderForEach(callback, node.left);
    callback(node);
    inOrderForEach(callback, node.right);
  };

  const preOrderForEach = (callback, node = root) => {
    if (!callback) throw new Error("A callback function is required.");
    if (node === null) return;

    callback(node);
    preOrderForEach(callback, node.left);
    preOrderForEach(callback, node.right);
  };

  const postOrderForEach = (callback, node = root) => {
    if (!callback) throw new Error("A callback function is required.");
    if (node === null) return;

    postOrderForEach(callback, node.left);
    postOrderForEach(callback, node.right);
    callback(node);
  };

  const height = (node) => {
    if (node === null) {
      return -1;
    }

    const leftHeight = height(node.left);
    const rightHeight = height(node.right);

    return Math.max(leftHeight, rightHeight) + 1;
  };

  const heightOfValue = (value) => {
    const node = find(value);
    if (node === null) {
      return null;
    }
    return height(node);
  };

  const depth = (value, node = root, currentDepth = 0) => {
    if (node === null) {
      return null;
    }

    if (node.data === value) {
      return currentDepth;
    }

    if (value < node.data) {
      return depth(value, node.left, currentDepth + 1);
    } else {
      return depth(value, node.right, currentDepth + 1);
    }
  };

  const isBalanced = (node = root) => {
    if (node === null) {
      return true;
    }

    const leftHeight = height(node.left);
    const rightHeight = height(node.right);

    if (Math.abs(leftHeight - rightHeight) > 1) {
      return false;
    }

    return isBalanced(node.left) && isBalanced(node.right);
  };

  const rebalance = () => {
    const nodes = [];
    inOrderForEach((node) => nodes.push(node.data));
    root = buildTree(nodes);
  };

  return {
    get root() {
      return root;
    },
    prettyPrint,
    find,
    insert,
    deleteItem,
    levelOrderForEach,
    inOrderForEach,
    preOrderForEach,
    postOrderForEach,
    height: heightOfValue,
    depth,
    isBalanced,
    rebalance,
  };
};
