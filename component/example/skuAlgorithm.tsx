/**sku算法实践 */
import { memo, useState, useEffect } from 'react'

// 要有一个函数判断当前选择是否是第三个选项，是就显示当前选项组合的新的库存

// 原数据结构
const standardDtos = [{
  history: 0,
  historyTime: "1652413404589",
  id: "16524134045880056",
  layer: 0,
  name: '颜色',
  parentId: '0',
  shopId: '1000042',
  standardTypeDtos: [
    { gdId: "16524134038170053", history: 0, historyTime: "1652413404832", id: "16524134048190057", name: "红", shopId: "1000042", standardId: "16524134045880056" },
    { gdId: "16524134038170053", history: 0, historyTime: "1652413404970", id: "16524134049700058", name: "绿", shopId: "1000042", standardId: "16524134045880056" }],
}, {
  history: 0,
  historyTime: "1652413405069",
  id: "16524134050690059",
  layer: 1,
  name: '尺码',
  parentId: '16524134045880056',
  shopId: '1000042',
  standardTypeDtos: [
    { gdId: "16524134038170053", history: 0, historyTime: "1652413405210", id: "16524134052090060", name: "s", shopId: "1000042", standardId: "16524134050690059" },
    { gdId: "16524134038170053", history: 0, historyTime: "1652413405336", id: "16524134053350061", name: "m", shopId: "1000042", standardId: "16524134050690059" }],
}, {
  history: 0,
  historyTime: "1652413406045",
  id: "16524134055690062",
  layer: 2,
  name: '规格',
  parentId: '16524134045880056',
  shopId: '1000042',
  standardTypeDtos: [
    { gdId: "16524134038170053", history: 0, historyTime: "1652413405600", id: "16524134052090063", name: "普通版", shopId: "1000042", standardId: "16524134055690062" },
    { gdId: "16524134038170053", history: 0, historyTime: "1652413405910", id: "16524134053350064", name: "豪华套餐", shopId: "1000042", standardId: "16524134055690062" }],
}, {
  history: 0,
  historyTime: "1652413406045",
  id: "16524134055690065",
  layer: 2,
  name: '配送时间',
  parentId: '16524134045880056',
  shopId: '1000042',
  standardTypeDtos: [
    { gdId: "16524134038170053", history: 0, historyTime: "1652413405600", id: "16524134052090065", name: "3天内发货", shopId: "1000042", standardId: "16524134055690065" },
    { gdId: "16524134038170053", history: 0, historyTime: "1652413405910", id: "16524134053350066", name: "7天内发货", shopId: "1000042", standardId: "16524134055690065" }],
}
]
const shGdStandardValueList = [
  {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405626",
    id: "16524134056260062",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 10000,
    sales: 15,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 91,
    tagPrice: 0,
    typeId1: "16524134048190057",
    typeId1Name: "红",
    typeId2: "16524134052090060",
    typeId2Name: "s",
    typeId3: "16524134052090063",
    typeId3Name: "普通版",
    typeId4: "16524134052090065",
    typeId4Name: "3天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405788",
    id: "16524134057880063",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 1000,
    sales: 15,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 90,
    tagPrice: 0,
    typeId1: "16524134048190057",
    typeId1Name: "红",
    typeId2: "16524134053350061",
    typeId2Name: "m",
    typeId3: "16524134052090063",
    typeId3Name: "普通版",
    typeId4: "16524134053350066",
    typeId4Name: "7天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405952",
    id: "16524134059510064",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 500,
    sales: 6,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 295,
    tagPrice: 0,
    typeId1: "16524134049700058",
    typeId1Name: "绿",
    typeId2: "16524134052090060",
    typeId2Name: "s",
    typeId3: "16524134053350064",
    typeId3Name: "豪华套餐",
    typeId4: "16524134053350066",
    typeId4Name: "7天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413406104",
    id: "16524134061030065",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 4000,
    sales: 1,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 399,
    tagPrice: 0,
    typeId1: "16524134049700058",
    typeId1Name: "绿",
    typeId2: "16524134053350061",
    typeId2Name: "m",
    typeId3: "16524134053350064",
    typeId3Name: "豪华套餐",
    typeId4: "16524134052090065",
    typeId4Name: "3天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405626",
    id: "16524134056260062",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 10000,
    sales: 15,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 100,
    tagPrice: 0,
    typeId1: "16524134048190057",
    typeId1Name: "红",
    typeId2: "16524134052090060",
    typeId2Name: "s",
    typeId3: "16524134052090063",
    typeId3Name: "普通版",
    typeId4: "16524134053350066",
    typeId4Name: "7天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405626",
    id: "16524134056260062",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 10000,
    sales: 15,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 65,
    tagPrice: 0,
    typeId1: "16524134048190057",
    typeId1Name: "红",
    typeId2: "16524134052090060",
    typeId2Name: "s",
    typeId3: "16524134053350064",
    typeId3Name: "豪华套餐",
    typeId4: "16524134053350066",
    typeId4Name: "7天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405626",
    id: "16524134056260062",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 10000,
    sales: 15,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 91,
    tagPrice: 0,
    typeId1: "16524134048190057",
    typeId1Name: "红",
    typeId2: "16524134052090060",
    typeId2Name: "s",
    typeId3: "16524134053350064",
    typeId3Name: "豪华套餐",
    typeId4: "16524134052090065",
    typeId4Name: "3天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405788",
    id: "16524134057880063",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 1000,
    sales: 15,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 20,
    tagPrice: 0,
    typeId1: "16524134048190057",
    typeId1Name: "红",
    typeId2: "16524134053350061",
    typeId2Name: "m",
    typeId3: "16524134053350064",
    typeId3Name: "豪华套餐",
    typeId4: "16524134053350066",
    typeId4Name: "7天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405788",
    id: "16524134057880063",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 1000,
    sales: 15,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 0,
    tagPrice: 0,
    typeId1: "16524134048190057",
    typeId1Name: "红",
    typeId2: "16524134053350061",
    typeId2Name: "m",
    typeId3: "16524134053350064",
    typeId3Name: "豪华套餐",
    typeId4: "16524134052090065",
    typeId4Name: "3天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405788",
    id: "16524134057880063",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 1000,
    sales: 15,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 0,
    tagPrice: 0,
    typeId1: "16524134048190057",
    typeId1Name: "红",
    typeId2: "16524134053350061",
    typeId2Name: "m",
    typeId3: "16524134052090063",
    typeId3Name: "普通版",
    typeId4: "16524134052090065",
    typeId4Name: "3天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405952",
    id: "16524134059510064",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 500,
    sales: 6,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 120,
    tagPrice: 0,
    typeId1: "16524134049700058",
    typeId1Name: "绿",
    typeId2: "16524134052090060",
    typeId2Name: "s",
    typeId3: "16524134053350064",
    typeId3Name: "豪华套餐",
    typeId4: "16524134052090065",
    typeId4Name: "3天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405952",
    id: "16524134059510064",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 500,
    sales: 6,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 50,
    tagPrice: 0,
    typeId1: "16524134049700058",
    typeId1Name: "绿",
    typeId2: "16524134052090060",
    typeId2Name: "s",
    typeId3: "16524134052090063",
    typeId3Name: "普通版",
    typeId4: "16524134053350066",
    typeId4Name: "7天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413405952",
    id: "16524134059510064",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 500,
    sales: 6,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 20,
    tagPrice: 0,
    typeId1: "16524134049700058",
    typeId1Name: "绿",
    typeId2: "16524134052090060",
    typeId2Name: "s",
    typeId3: "16524134052090063",
    typeId3Name: "普通版",
    typeId4: "16524134052090065",
    typeId4Name: "3天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413406104",
    id: "16524134061030065",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 4000,
    sales: 1,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 350,
    tagPrice: 0,
    typeId1: "16524134049700058",
    typeId1Name: "绿",
    typeId2: "16524134053350061",
    typeId2Name: "m",
    typeId3: "16524134053350064",
    typeId3Name: "豪华套餐",
    typeId4: "16524134053350066",
    typeId4Name: "7天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413406104",
    id: "16524134061030065",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 4000,
    sales: 1,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 40,
    tagPrice: 0,
    typeId1: "16524134049700058",
    typeId1Name: "绿",
    typeId2: "16524134053350061",
    typeId2Name: "m",
    typeId3: "16524134052090063",
    typeId3Name: "普通版",
    typeId4: "16524134053350066",
    typeId4Name: "7天内发货",
  }, {
    codeId: "0",
    equityPrice: 0,
    gdId: "16524134038170053",
    history: 0,
    historyTime: "1652413406104",
    id: "16524134061030065",
    imageId: "0",
    imageUrl: "",
    initStock: 0,
    price: 4000,
    sales: 1,
    shopId: "1000042",
    standardId1: "16524134045880056",
    standardId1Name: "颜色",
    standardId2: "16524134050690059",
    standardId2Name: "尺码",
    standardId3: "16524134050690062",
    standardId3Name: "规格",
    standardId4: "16524134050690065",
    standardId4Name: "配送时间",
    stock: 10,
    tagPrice: 0,
    typeId1: "16524134049700058",
    typeId1Name: "绿",
    typeId2: "16524134053350061",
    typeId2Name: "m",
    typeId3: "16524134052090063",
    typeId3Name: "普通版",
    typeId4: "16524134052090065",
    typeId4Name: "3天内发货",
  }
]

const SkuAlgorithmn = memo(() => {
  const [skuMap, setskuMap] = useState([]) // 
  const [isLoading, setIsLoading] = useState(true) // 等待数据加载完成
  const [stock, setStock] = useState(0)

  useEffect(() => {
    if (!skuMap.length && isLoading) {
      let _list = []
      standardDtos.forEach(item => {
        const list = {
          title: item.name, disabled: -1, check: -1, sub: item.standardTypeDtos.map(iitem => {
            let res = { name: iitem.name, disabled: false }
            return res
          })
        }
        _list = [..._list, ...[list]]
      })
      setskuMap(_list)
      setIsLoading(false)
    } else {
      setIsLoading(true)
    }
  })

  /**
   * 列举规格的组合, 并做为判断对应组合结果的基准
   * @returns list 返会组合好的元素和库存列表
   **/
  const groupSku = () => {
    const list = shGdStandardValueList.map(item => {
      let _list = [item.typeId1Name, item.typeId2Name, item.typeId3Name, item.typeId4Name, item.stock]
      return _list
    })
    return list
  }

  /**
   * 选择sku选项的结果
   * @params arr 当前页面选择的数组
   **/
  const getStock = (arr: string[]) => {
    const list = groupSku()
    list.forEach(item => {
      if (item[0] == arr[0] && item[1] == arr[1] && item[2] == arr[2] && item[3] == arr[3]) {
        setStock(item[4] as number)
      }
    })
  }

  /**
   * 获取当前选项置灰的元素
   * @param val 当前元素
   * @returns disabledEleList 返回要置灰元素列表
   */
  const handleDisable = (val: string) => {
    const skugroup = groupSku()
    // 获取当前元素的不可选范围
    let noStockList = skugroup.filter(sku => sku.includes(0) && sku.includes(val))
    let disabledEleList = []

    // 处理元素不可选范围去重
    noStockList.forEach((item) => {
      item.forEach(k => {
        if (k !== val && !disabledEleList.includes(k) && k !== 0) {
          disabledEleList = [...disabledEleList, k]
        }
      })
    })
    return disabledEleList
  }

  /* 处理当前选择 */
  const handleCurrentChose = (layerIndex: number, subIndex: number, subItem: string) => {
    if (skuMap[layerIndex].sub[subIndex].disabled) { // 置灰的不能点
      skuMap[layerIndex].check = -1
      return
    }
    skuMap[layerIndex].check = subIndex // 判断同层切换

    const disabledEleList = handleDisable(subItem) // 判断当前选项无库存的置灰    
    console.log(disabledEleList)
    skuMap.forEach(item => {
      item.sub.forEach(subItem => {
        subItem.disabled = disabledEleList.includes(subItem.name)
        item.check = disabledEleList.includes(subItem.name) ? -1 : item.check  // 处理之前选中，但是在改选项的禁选范围内置灰
      })
    })

    const isChecked = skuMap.every(item => item.check !== -1)  // 判断是否选完
    if (isChecked) {
      const choseList: string[] = skuMap.map(item => { // 获取选完的元素
        return item.sub[item.check].name
      })
      getStock(choseList) // 获取库存
    }

    setskuMap([...skuMap])
  }

  return <div>
    {isLoading && (<div className="w-full h-full">
      {skuMap.length && skuMap.map((item, index: number) => (<div key={index} className="flex flex-col">
        <div className="flex-none p-4 w-fit mb-4">{item.title}</div>
        <div className="flex justify-center w-[700px]">
          {item.sub.map((subItem, subIndex: number) => <div key={subIndex}
            className={`p-4 border-solid border-2 mx-4 flex-1 text-center ${subItem.disabled ? 'text-gray-400 border-gray-400' : 'border-black text-black'} ${item.check === subIndex && 'border-15 text-2'}`}
            onClick={() => handleCurrentChose(index, subIndex, subItem.name)}>{subItem.name}</div>)}
        </div>
      </div>))}
      <div>剩余库存：{stock || ''}</div>
    </div>)}
  </div>
})
export default SkuAlgorithmn
