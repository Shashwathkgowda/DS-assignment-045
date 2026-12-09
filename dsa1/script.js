/* ================= TABS ================= */
document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(x => x.classList.remove("active"));

    button.classList.add("active");
    document.getElementById(button.dataset.target).classList.add("active");
  });
});

function setMessage(id, text) {
  document.getElementById(id).textContent = text;
}

/* ================= 1. STACK ================= */
let stack = [];

function renderStack() {
  const view = document.getElementById("stackView");
  view.innerHTML = "";
  stack.forEach(value => {
    const div = document.createElement("div");
    div.className = "node";
    div.textContent = value;
    view.appendChild(div);
  });
}

function stackPush() {
  const value = document.getElementById("stackValue").value;
  if (value === "") return setMessage("stackMsg", "Enter a value.");
  stack.push(Number(value));
  renderStack();
  setMessage("stackMsg", `Pushed ${value}.`);
}

function stackPop() {
  if (stack.length === 0) return setMessage("stackMsg", "Stack is empty.");
  const removed = stack.pop();
  renderStack();
  setMessage("stackMsg", `Popped ${removed}.`);
}

function stackPeek() {
  if (stack.length === 0) return setMessage("stackMsg", "Stack is empty.");
  setMessage("stackMsg", `Top element is ${stack[stack.length - 1]}.`);
}

function stackSearch() {
  const value = Number(document.getElementById("stackValue").value);
  const index = stack.indexOf(value);
  setMessage("stackMsg", index === -1 ? "Value not found." : `Found at position ${index + 1} from bottom.`);
}

function stackClear() {
  stack = [];
  renderStack();
  setMessage("stackMsg", "Stack cleared.");
}

/* ================= 2. QUEUE ================= */
let queue = [];

function renderQueue() {
  const view = document.getElementById("queueView");
  view.innerHTML = "";
  queue.forEach(value => {
    const div = document.createElement("div");
    div.className = "node";
    div.textContent = value;
    view.appendChild(div);
  });
}

function queueInsertEnd() {
  const value = document.getElementById("queueValue").value;
  if (value === "") return setMessage("queueMsg", "Enter a value.");
  queue.push(Number(value));
  renderQueue();
  setMessage("queueMsg", `Inserted ${value} at end.`);
}

function queueInsertBegin() {
  const value = document.getElementById("queueValue").value;
  if (value === "") return setMessage("queueMsg", "Enter a value.");
  queue.unshift(Number(value));
  renderQueue();
  setMessage("queueMsg", `Inserted ${value} at beginning.`);
}

function queueDeleteBegin() {
  if (queue.length === 0) return setMessage("queueMsg", "Queue is empty.");
  const removed = queue.shift();
  renderQueue();
  setMessage("queueMsg", `Deleted ${removed} from beginning.`);
}

function queueSearch() {
  const value = Number(document.getElementById("queueValue").value);
  const index = queue.indexOf(value);
  setMessage("queueMsg", index === -1 ? "Value not found." : `Found at position ${index + 1}.`);
}

function queueClear() {
  queue = [];
  renderQueue();
  setMessage("queueMsg", "Queue cleared.");
}

/* ================= 3. TOWER OF HANOI ================= */
let hanoiPegs = [[], [], []];
let hanoiMoves = [];
let hanoiMoveIndex = 0;

function startHanoi() {
  const size = Number(document.getElementById("hanoiSize").value);

  if (size < 1 || size > 8) {
    return setMessage("hanoiMsg", "Enter maximum disks between 1 and 8.");
  }

  hanoiPegs = [[], [], []];
  for (let i = size; i >= 1; i--) hanoiPegs[0].push(i);

  hanoiMoves = [];
  hanoiMoveIndex = 0;

  solveHanoi(size, 0, 2, 1);
  renderHanoi();
  setMessage("hanoiMsg", `Total moves required: ${hanoiMoves.length}. Click Next Move.`);
}

function solveHanoi(n, from, to, helper) {
  if (n === 0) return;

  solveHanoi(n - 1, from, helper, to);
  hanoiMoves.push([from, to]);
  solveHanoi(n - 1, helper, to, from);
}

function hanoiNext() {
  if (hanoiMoveIndex >= hanoiMoves.length) {
    return setMessage("hanoiMsg", "All moves completed.");
  }

  const [from, to] = hanoiMoves[hanoiMoveIndex];
  const disk = hanoiPegs[from].pop();
  hanoiPegs[to].push(disk);

  hanoiMoveIndex++;
  renderHanoi();
  setMessage("hanoiMsg", `Moved disk ${disk} from Peg ${from + 1} to Peg ${to + 1}.`);
}

function hanoiReset() {
  hanoiPegs = [[], [], []];
  hanoiMoves = [];
  hanoiMoveIndex = 0;
  renderHanoi();
  setMessage("hanoiMsg", "Reset complete.");
}

function renderHanoi() {
  const view = document.getElementById("hanoiView");
  view.innerHTML = "";

  hanoiPegs.forEach((peg, index) => {
    const pegDiv = document.createElement("div");
    pegDiv.className = "peg";
    pegDiv.innerHTML = `<strong>Peg ${index + 1}</strong>`;

    peg.forEach(disk => {
      const diskDiv = document.createElement("div");
      diskDiv.className = "disk";
      diskDiv.style.width = disk * 25 + "px";
      diskDiv.textContent = disk;
      pegDiv.appendChild(diskDiv);
    });

    view.appendChild(pegDiv);
  });
}

/* ================= 4. DOUBLY LINKED LIST ================= */
class DNode {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

let dllHead = null;
let dllTail = null;

function renderDLL() {
  const view = document.getElementById("dllView");
  view.innerHTML = "";

  let current = dllHead;
  while (current) {
    const node = document.createElement("div");
    node.className = "node";
    node.textContent = current.value;
    view.appendChild(node);

    if (current.next) {
      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "⇄";
      view.appendChild(arrow);
    }

    current = current.next;
  }
}

function dllInsertBegin() {
  const value = document.getElementById("dllValue").value;
  if (value === "") return setMessage("dllMsg", "Enter a value.");

  const node = new DNode(Number(value));

  if (!dllHead) {
    dllHead = dllTail = node;
  } else {
    node.next = dllHead;
    dllHead.prev = node;
    dllHead = node;
  }

  renderDLL();
  setMessage("dllMsg", `Inserted ${value} at beginning.`);
}

function dllInsertEnd() {
  const value = document.getElementById("dllValue").value;
  if (value === "") return setMessage("dllMsg", "Enter a value.");

  const node = new DNode(Number(value));

  if (!dllHead) {
    dllHead = dllTail = node;
  } else {
    dllTail.next = node;
    node.prev = dllTail;
    dllTail = node;
  }

  renderDLL();
  setMessage("dllMsg", `Inserted ${value} at end.`);
}

function dllDeleteBegin() {
  if (!dllHead) return setMessage("dllMsg", "List is empty.");

  const removed = dllHead.value;
  dllHead = dllHead.next;

  if (dllHead) dllHead.prev = null;
  else dllTail = null;

  renderDLL();
  setMessage("dllMsg", `Deleted ${removed} from beginning.`);
}

function dllDeleteEnd() {
  if (!dllTail) return setMessage("dllMsg", "List is empty.");

  const removed = dllTail.value;
  dllTail = dllTail.prev;

  if (dllTail) dllTail.next = null;
  else dllHead = null;

  renderDLL();
  setMessage("dllMsg", `Deleted ${removed} from end.`);
}

function dllSearch() {
  const value = Number(document.getElementById("dllValue").value);
  let current = dllHead;
  let position = 1;

  while (current) {
    if (current.value === value) {
      return setMessage("dllMsg", `Found ${value} at position ${position}.`);
    }
    current = current.next;
    position++;
  }

  setMessage("dllMsg", "Value not found.");
}

function dllClear() {
  dllHead = dllTail = null;
  renderDLL();
  setMessage("dllMsg", "Doubly linked list cleared.");
}

/* ================= 5. SINGLY LINKED LIST ================= */
class SNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

let sllHead = null;

function renderSLL() {
  const view = document.getElementById("sllView");
  view.innerHTML = "";

  let current = sllHead;
  while (current) {
    const node = document.createElement("div");
    node.className = "node";
    node.textContent = current.value;
    view.appendChild(node);

    if (current.next) {
      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "→";
      view.appendChild(arrow);
    }

    current = current.next;
  }
}

function sllEnqueue() {
  const value = document.getElementById("sllValue").value;
  if (value === "") return setMessage("sllMsg", "Enter a value.");

  const node = new SNode(Number(value));

  if (!sllHead) {
    sllHead = node;
  } else {
    let current = sllHead;
    while (current.next) current = current.next;
    current.next = node;
  }

  renderSLL();
  setMessage("sllMsg", `Enqueued ${value}.`);
}

function sllDequeue() {
  if (!sllHead) return setMessage("sllMsg", "List is empty.");

  const removed = sllHead.value;
  sllHead = sllHead.next;

  renderSLL();
  setMessage("sllMsg", `Dequeued ${removed}.`);
}

function sllSearch() {
  const value = Number(document.getElementById("sllValue").value);
  let current = sllHead;
  let position = 1;

  while (current) {
    if (current.value === value) {
      return setMessage("sllMsg", `Found ${value} at position ${position}.`);
    }
    current = current.next;
    position++;
  }

  setMessage("sllMsg", "Value not found.");
}

function sllClear() {
  sllHead = null;
  renderSLL();
  setMessage("sllMsg", "Singly linked list cleared.");
}

/* ================= 6. SPARSE MATRIX ================= */
let sparseMatrix = {};

function sparseInsert() {
  const row = Number(document.getElementById("sparseRow").value);
  const col = Number(document.getElementById("sparseCol").value);
  const value = Number(document.getElementById("sparseValue").value);

  if (isNaN(row) || isNaN(col) || isNaN(value)) {
    return setMessage("sparseMsg", "Enter row, column and value.");
  }

  sparseMatrix[`${row},${col}`] = value;
  sparseDisplay();
  setMessage("sparseMsg", `Inserted ${value} at row ${row}, column ${col}.`);
}

function sparseDisplay() {
  const view = document.getElementById("sparseView");
  view.innerHTML = "";

  let maxRow = 0;
  let maxCol = 0;

  Object.keys(sparseMatrix).forEach(key => {
    const [r, c] = key.split(",").map(Number);
    maxRow = Math.max(maxRow, r);
    maxCol = Math.max(maxCol, c);
  });

  for (let r = 0; r <= maxRow; r++) {
    for (let c = 0; c <= maxCol; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";

      const value = sparseMatrix[`${r},${c}`];
      if (value !== undefined) {
        cell.classList.add("filled");
        cell.textContent = value;
      } else {
        cell.textContent = 0;
      }

      view.appendChild(cell);
    }
  }

  view.style.gridTemplateColumns = `repeat(${maxCol + 1}, 50px)`;
}

function sparseClear() {
  sparseMatrix = {};
  document.getElementById("sparseView").innerHTML = "";
  setMessage("sparseMsg", "Sparse matrix cleared.");
}

/* ================= 7. CIRCULAR SINGLY LINKED LIST ================= */
class CNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

let csllTail = null;

function renderCSLL() {
  const view = document.getElementById("csllView");
  view.innerHTML = "";

  if (!csllTail) return;

  let current = csllTail.next;

  do {
    const node = document.createElement("div");
    node.className = "node";
    node.textContent = current.value;
    view.appendChild(node);

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "→";
    view.appendChild(arrow);

    current = current.next;
  } while (current !== csllTail.next);

  const circular = document.createElement("span");
  circular.className = "arrow";
  circular.textContent = "↺";
  view.appendChild(circular);
}

function csllEnqueue() {
  const value = document.getElementById("csllValue").value;
  if (value === "") return setMessage("csllMsg", "Enter a value.");

  const node = new CNode(Number(value));

  if (!csllTail) {
    csllTail = node;
    node.next = node;
  } else {
    node.next = csllTail.next;
    csllTail.next = node;
    csllTail = node;
  }

  renderCSLL();
  setMessage("csllMsg", `Enqueued ${value}.`);
}

function csllDequeue() {
  if (!csllTail) return setMessage("csllMsg", "List is empty.");

  const head = csllTail.next;
  const removed = head.value;

  if (csllTail === head) {
    csllTail = null;
  } else {
    csllTail.next = head.next;
  }

  renderCSLL();
  setMessage("csllMsg", `Dequeued ${removed}.`);
}

function csllSearch() {
  const value = Number(document.getElementById("csllValue").value);

  if (!csllTail) return setMessage("csllMsg", "List is empty.");

  let current = csllTail.next;
  let position = 1;

  do {
    if (current.value === value) {
      return setMessage("csllMsg", `Found ${value} at position ${position}.`);
    }

    current = current.next;
    position++;
  } while (current !== csllTail.next);

  setMessage("csllMsg", "Value not found.");
}

function csllClear() {
  csllTail = null;
  renderCSLL();
  setMessage("csllMsg", "Circular singly linked list cleared.");
}

/* ================= 8. TRAVERSAL ================= */
function traversalStart() {
  const input = document.getElementById("traversalInput").value;
  const values = input.split(",").map(x => x.trim()).filter(x => x !== "");

  const view = document.getElementById("traversalView");
  view.innerHTML = "";

  values.forEach((value, index) => {
    const node = document.createElement("div");
    node.className = "node";
    node.textContent = value;
    view.appendChild(node);

    if (index < values.length - 1) {
      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "→";
      view.appendChild(arrow);
    }
  });

  setMessage("traversalMsg", `Traversal order: ${values.join(" → ")}`);
}

function traversalClear() {
  document.getElementById("traversalInput").value = "";
  document.getElementById("traversalView").innerHTML = "";
  setMessage("traversalMsg", "Traversal cleared.");
}

/* ================= 9. BINARY TREE ================= */
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

let binaryRoot = null;

function binaryInsert() {
  const value = Number(document.getElementById("binaryValue").value);

  if (isNaN(value)) return setMessage("binaryMsg", "Enter a number.");

  const newNode = new TreeNode(value);

  if (!binaryRoot) {
    binaryRoot = newNode;
  } else {
    const queue = [binaryRoot];

    while (queue.length) {
      const current = queue.shift();

      if (!current.left) {
        current.left = newNode;
        break;
      } else if (!current.right) {
        current.right = newNode;
        break;
      }

      queue.push(current.left);
      queue.push(current.right);
    }
  }

  renderTree(binaryRoot, "binaryView");
  setMessage("binaryMsg", `Inserted ${value}.`);
}

function binaryTraverse(type) {
  if (!binaryRoot) return setMessage("binaryMsg", "Tree is empty.");

  let result = [];

  function traverse(node) {
    if (!node) return;

    if (type === "preorder") result.push(node.value);
    traverse(node.left);
    if (type === "inorder") result.push(node.value);
    traverse(node.right);
    if (type === "postorder") result.push(node.value);
  }

  traverse(binaryRoot);
  setMessage("binaryMsg", `${type.toUpperCase()}: ${result.join(", ")}`);
}

function binarySearch() {
  const value = Number(document.getElementById("binaryValue").value);
  const queue = [binaryRoot];

  while (queue.length) {
    const current = queue.shift();

    if (!current) continue;

    if (current.value === value) {
      return setMessage("binaryMsg", `Found ${value} in binary tree.`);
    }

    queue.push(current.left);
    queue.push(current.right);
  }

  setMessage("binaryMsg", "Value not found.");
}

function binaryClear() {
  binaryRoot = null;
  document.getElementById("binaryView").innerHTML = "";
  setMessage("binaryMsg", "Binary tree cleared.");
}

/* ================= 10. BST ================= */
let bstRoot = null;

function bstInsert() {
  const value = Number(document.getElementById("bstValue").value);

  if (isNaN(value)) return setMessage("bstMsg", "Enter a number.");

  bstRoot = insertBST(bstRoot, value);
  renderTree(bstRoot, "bstView");
  setMessage("bstMsg", `Inserted ${value}.`);
}

function insertBST(root, value) {
  if (!root) return new TreeNode(value);

  if (value < root.value) root.left = insertBST(root.left, value);
  else root.right = insertBST(root.right, value);

  return root;
}

function bstSearch() {
  const value = Number(document.getElementById("bstValue").value);
  let current = bstRoot;

  while (current) {
    if (value === current.value) {
      return setMessage("bstMsg", `Found ${value} in BST.`);
    }

    current = value < current.value ? current.left : current.right;
  }

  setMessage("bstMsg", "Value not found.");
}

function bstDelete() {
  const value = Number(document.getElementById("bstValue").value);
  bstRoot = deleteBST(bstRoot, value);
  renderTree(bstRoot, "bstView");
  setMessage("bstMsg", `Delete operation completed for ${value}.`);
}

function deleteBST(root, value) {
  if (!root) return null;

  if (value < root.value) {
    root.left = deleteBST(root.left, value);
  } else if (value > root.value) {
    root.right = deleteBST(root.right, value);
  } else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;

    let successor = root.right;
    while (successor.left) successor = successor.left;

    root.value = successor.value;
    root.right = deleteBST(root.right, successor.value);
  }

  return root;
}

function bstInorder() {
  if (!bstRoot) return setMessage("bstMsg", "BST is empty.");

  let result = [];

  function inorder(node) {
    if (!node) return;
    inorder(node.left);
    result.push(node.value);
    inorder(node.right);
  }

  inorder(bstRoot);
  setMessage("bstMsg", `Inorder: ${result.join(", ")}`);
}

function bstClear() {
  bstRoot = null;
  document.getElementById("bstView").innerHTML = "";
  setMessage("bstMsg", "BST cleared.");
}

/* ================= 11. AVL TREE ================= */
let avlRoot = null;

function height(node) {
  return node ? node.height : 0;
}

function updateHeight(node) {
  node.height = 1 + Math.max(height(node.left), height(node.right));
}

function balanceFactor(node) {
  return node ? height(node.left) - height(node.right) : 0;
}

function rotateRight(y) {
  const x = y.left;
  const temp = x.right;

  x.right = y;
  y.left = temp;

  updateHeight(y);
  updateHeight(x);

  return x;
}

function rotateLeft(x) {
  const y = x.right;
  const temp = y.left;

  y.left = x;
  x.right = temp;

  updateHeight(x);
  updateHeight(y);

  return y;
}

function avlInsert() {
  const value = Number(document.getElementById("avlValue").value);

  if (isNaN(value)) return setMessage("avlMsg", "Enter a number.");

  avlRoot = insertAVL(avlRoot, value);
  renderTree(avlRoot, "avlView");
  setMessage("avlMsg", `Inserted ${value}.`);
}

function insertAVL(node, value) {
  if (!node) return new AVLNode(value);

  if (value < node.value) node.left = insertAVL(node.left, value);
  else if (value > node.value) node.right = insertAVL(node.right, value);
  else return node;

  updateHeight(node);

  const balance = balanceFactor(node);

  if (balance > 1 && value < node.left.value) return rotateRight(node);
  if (balance < -1 && value > node.right.value) return rotateLeft(node);
  if (balance > 1 && value > node.left.value) {
    node.left = rotateLeft(node.left);
    return rotateRight(node);
  }
  if (balance < -1 && value < node.right.value) {
    node.right = rotateRight(node.right);
    return rotateLeft(node);
  }

  return node;
}

class AVLNode extends TreeNode {
  constructor(value) {
    super(value);
    this.height = 1;
  }
}

function avlSearch() {
  const value = Number(document.getElementById("avlValue").value);
  let current = avlRoot;

  while (current) {
    if (value === current.value) {
      return setMessage("avlMsg", `Found ${value} in AVL tree.`);
    }

    current = value < current.value ? current.left : current.right;
  }

  setMessage("avlMsg", "Value not found.");
}

function avlDelete() {
  const value = Number(document.getElementById("avlValue").value);
  avlRoot = deleteAVL(avlRoot, value);
  renderTree(avlRoot, "avlView");
  setMessage("avlMsg", `Delete operation completed for ${value}.`);
}

function deleteAVL(node, value) {
  if (!node) return null;

  if (value < node.value) {
    node.left = deleteAVL(node.left, value);
  } else if (value > node.value) {
    node.right = deleteAVL(node.right, value);
  } else {
    if (!node.left) return node.right;
    if (!node.right) return node.left;

    let successor = node.right;
    while (successor.left) successor = successor.left;

    node.value = successor.value;
    node.right = deleteAVL(node.right, successor.value);
  }

  updateHeight(node);

  const balance = balanceFactor(node);

  if (balance > 1 && balanceFactor(node.left) >= 0) return rotateRight(node);
  if (balance > 1 && balanceFactor(node.left) < 0) {
    node.left = rotateLeft(node.left);
    return rotateRight(node);
  }

  if (balance < -1 && balanceFactor(node.right) <= 0) return rotateLeft(node);
  if (balance < -1 && balanceFactor(node.right) > 0) {
    node.right = rotateRight(node.right);
    return rotateLeft(node);
  }

  return node;
}

function avlInorder() {
  if (!avlRoot) return setMessage("avlMsg", "AVL tree is empty.");

  let result = [];

  function inorder(node) {
    if (!node) return;
    inorder(node.left);
    result.push(node.value);
    inorder(node.right);
  }

  inorder(avlRoot);
  setMessage("avlMsg", `Inorder: ${result.join(", ")}`);
}

function avlClear() {
  avlRoot = null;
  document.getElementById("avlView").innerHTML = "";
  setMessage("avlMsg", "AVL tree cleared.");
}

/* ================= TREE RENDERER ================= */
function renderTree(root, viewId) {
  const view = document.getElementById(viewId);
  view.innerHTML = "";

  if (!root) return;

  const levels = [];
  const queue = [{ node: root, level: 0 }];
  let maxLevel = 0;

  while (queue.length) {
    const { node, level } = queue.shift();
    maxLevel = Math.max(maxLevel, level);

    if (!levels[level]) levels[level] = [];
    levels[level].push(node ? node.value : " ");

    if (node) {
      queue.push({ node: node.left, level: level + 1 });
      queue.push({ node: node.right, level: level + 1 });
    }
  }

  levels.forEach(level => {
    const row = document.createElement("div");
    row.className = "tree-row";

    level.forEach(value => {
      const node = document.createElement("span");
      node.className = "tree-node";
      node.textContent = value;
      row.appendChild(node);
    });

    view.appendChild(row);
  });
}