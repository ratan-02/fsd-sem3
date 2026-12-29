// Exp 1: EventEmitter, DOM-like event handling and event loop order
// Run: node exp01-events.js
import EventEmitter from "events";

// 1. Custom EventEmitter with "greet" and "exit" events
class Greeter extends EventEmitter {}
const greeter = new Greeter();

greeter.on("greet", (name) => console.log(`Hello, ${name}!`));
greeter.on("exit", () => console.log("Exiting..."));

greeter.emit("greet", "Student");
greeter.emit("exit");

// 2. DOM-like event handling: events bubble from child to parent
class Node extends EventEmitter {
  constructor(name, parent = null) {
    super();
    this.name = name;
    this.parent = parent;
  }

  dispatch(type) {
    let current = this;
    while (current) {
      current.emit(type, { type, target: this.name, currentTarget: current.name });
      current = current.parent;
    }
  }
}

const page = new Node("page");
const form = new Node("form", page);
const button = new Node("button", form);

page.on("click", (e) => console.log(`page got ${e.type} from ${e.target}`));
form.on("click", (e) => console.log(`form got ${e.type} from ${e.target}`));
button.on("click", (e) => console.log(`button got ${e.type} (target: ${e.target})`));

button.dispatch("click");

// 3. Event loop order
// Sync code runs first, then the microtask queues (nextTick and promises), then timers
// and setImmediate. In ESM the promise can print before nextTick; in CJS nextTick goes first.
// setTimeout vs setImmediate order is not fixed in the main module.
setTimeout(() => console.log("setTimeout"), 0);
setImmediate(() => console.log("setImmediate"));
process.nextTick(() => console.log("process.nextTick"));
Promise.resolve().then(() => console.log("promise"));
console.log("sync code");
