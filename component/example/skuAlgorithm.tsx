/**sku算法实践 */
import { memo, useState, useEffect, useContext } from 'react'
import classNames from 'classnames'
import { ThemeContext } from '@store/context'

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
  const theme = useContext(ThemeContext)
  const [skuMap, setskuMap] = useState([]) // 
  const [isLoading, setIsLoading] = useState(true) // 等待数据加载完成
  const [stock, setStock] = useState<number | null>(null) // null 表示还没选完整

  useEffect(() => {
    if (!skuMap.length && isLoading) {
      let _list = []
      standardDtos.forEach(item => {
        const list = {
          title: item.name, disabled: -1, check: -1, sub: item.standardTypeDtos.map(iitem => {
            const res = { name: iitem.name, disabled: false }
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
   * 把原始数据整理成 [规格1, 规格2, 规格3, 规格4, 库存] 的组合表，作为判断基准
   **/
  const groupSku = () =>
    shGdStandardValueList.map((item) => [
      item.typeId1Name,
      item.typeId2Name,
      item.typeId3Name,
      item.typeId4Name,
      item.stock,
    ])

  /**
   * 判断某个选项是否还有可售组合：
   * 除当前层外，其余层取「已选中的值」，未选中的层不做限制，
   * 只要存在一条有库存且与这些值一致的组合，该选项就可选
   **/
  const isOptionDisabled = (
    list: typeof skuMap,
    layerIndex: number,
    name: string
  ) => {
    const fixed = list.map((item, index) => {
      if (index === layerIndex) return name
      return item.check === -1 ? null : item.sub[item.check].name
    })
    return !groupSku().some(
      (row) =>
        (row[4] as number) > 0 &&
        row
          .slice(0, 4)
          .every((value, index) => fixed[index] === null || fixed[index] === value)
    )
  }

  /**
   * 按当前选择刷新所有选项的置灰状态，并同步剩余库存
   * @param list 已经更新过选中项的规格列表
   **/
  const refreshSkuState = (list: typeof skuMap) => {
    list.forEach((item, layerIndex) => {
      item.sub.forEach((subItem, subIndex) => {
        // 已选中的选项保持可点，避免选中态被自己置灰
        subItem.disabled =
          item.check !== subIndex &&
          isOptionDisabled(list, layerIndex, subItem.name)
      })
    })

    const isChecked = list.every((item) => item.check !== -1) // 判断是否选完
    if (!isChecked) {
      setStock(null)
      return
    }

    const choseList: string[] = list.map((item) => item.sub[item.check].name)
    const matched = groupSku().find((row) =>
      row.slice(0, 4).every((value, index) => value === choseList[index])
    )
    setStock(matched ? (matched[4] as number) : 0)
  }

  /* 处理当前选择 */
  const handleCurrentChose = (layerIndex: number, subIndex: number) => {
    if (skuMap[layerIndex].sub[subIndex].disabled) return // 置灰的不能点

    // 深拷贝一份再计算，避免直接改 state 里的对象
    const next = skuMap.map((item, index) => ({
      ...item,
      sub: item.sub.map((subItem) => ({ ...subItem })),
      check: index === layerIndex ? subIndex : item.check,
    }))
    refreshSkuState(next)
    setskuMap(next)
  }

  const panelCls = theme
    ? 'border-black/10 bg-white/70 text-gray-800'
    : 'border-white/15 bg-white/5 text-gray-100'
  const mutedCls = theme ? 'text-gray-500' : 'text-gray-300'

  // 规格按钮的三种状态：选中 / 可选 / 无库存置灰
  const getOptionCls = (selected: boolean, disabled: boolean) => {
    if (disabled) return 'cursor-not-allowed border-dashed opacity-35 border-current'
    if (selected) {
      return theme
        ? 'border-transparent bg-black text-white shadow-sm'
        : 'border-transparent bg-white text-black shadow-sm'
    }
    return theme
      ? 'border-black/15 bg-white text-gray-700 hover:border-black/50'
      : 'border-white/20 bg-white/10 text-gray-100 hover:border-white/50'
  }

  return (
    <div
      className={`w-full max-w-[640px] rounded-2xl border ${panelCls} p-[20px] md:p-[28px]`}
    >
      <div className="flex flex-wrap items-end justify-between gap-[8px]">
        <div className="text-[20px]">规格选择</div>
        <div className={`text-[12px] ${mutedCls}`}>按库存联动置灰</div>
      </div>

      {isLoading && skuMap.length ? (
        <div className="mt-[20px] flex flex-col gap-[20px]">
          {skuMap.map((item, index: number) => (
            <div key={index} className="flex flex-col gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <span className="text-[14px]">{item.title}</span>
                <span className={`text-[12px] ${mutedCls}`}>
                  {item.check !== -1 ? item.sub[item.check].name : '未选择'}
                </span>
              </div>
              <div className="flex flex-wrap gap-[10px]">
                {item.sub.map((subItem, subIndex: number) => {
                  const selected = item.check === subIndex
                  return (
                    <button
                      key={subIndex}
                      type="button"
                      disabled={subItem.disabled && !selected}
                      aria-pressed={selected}
                      onClick={() => handleCurrentChose(index, subIndex)}
                      className={classNames(
                        'min-w-[76px] rounded-lg border px-[18px] py-[9px] text-[14px] transition',
                        getOptionCls(selected, subItem.disabled)
                      )}
                    >
                      {subItem.name}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      <div
        className={`mt-[22px] flex items-center justify-between border-t pt-[16px] text-[14px] ${
          theme ? 'border-black/10' : 'border-white/10'
        }`}
      >
        <span className={mutedCls}>剩余库存</span>
        <span className="text-[18px] font-medium">
          {stock === null ? '—' : stock === 0 ? '无货' : `${stock} 件`}
        </span>
      </div>
    </div>
  )
})
export default SkuAlgorithmn
