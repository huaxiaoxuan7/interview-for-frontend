const obj = {
  name: "Alice",
  greet: function () {
    console.log("Hello, " + this.name);
  },
  greetArrow: () => {
    console.log("Hi, " + this.name);
  },
};

obj.greet();
obj.greetArrow();
const greetFunc = obj.greet;
const greetArrowFunc = obj.greet;
greetFunc();

// TODO: 预测此文件输出的内容
