var blockTargetRenderer = null; // Consider modifying at main.js

class Argument {
    value = "";
    constructor(value,defaultValue="") {
        this.value = value;
        this.defaultValue = defaultValue;
    }
}
class Block {
    name = "My Block";
    arguments = {};
    onrun = function() {
        console.log("Hello, World");
    };
    onadd = function() {
        this.value = this.defaultValue ?? "";
    };
}
