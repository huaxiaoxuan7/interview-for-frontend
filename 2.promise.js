// 有如下代码:
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");

// TODO: 预测console输出顺序?

// TODO: 现有Promise封装的接口fetchData(id),有id数组,编写请求方法,等所有数据都返回后，统一用数组打印结果。
const fetchData = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Result of id ${id}.`);
    }, 100);
  });
};

const ids = [{ id: 1 }, { id: 3 }, { id: 9 }];
// write code here

const handleAsyncFn = () => {};
