const testDecorator = () => {
  return (target: any) => { // target代表装饰的目标，等于例子的DecoratorTest
    target.isTeatable =true; //往target原型上的constructor添加了isTeatable =true
    console.log(target);
  }
}

@testDecorator() // 装饰器指定要装饰的目标
export default class DecoratorTest {
  public name = ''
  public age = 0
}