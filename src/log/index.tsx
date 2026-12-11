import { DiamondAlbum } from '@component/example/diamondAlbum';
import Layout from '@component/layout';
import { memo } from 'react';

const list = [
  { itemTag: "a", style: { tagStyle: "green round-sm", areaStyle: "blue", textStyle: "black" }, data: "25%" },
  { itemTag: "b", style: { tagStyle: "green round-sm", areaStyle: "blue", textStyle: "black" }, data: "25%" },
  { itemTag: "c", style: { tagStyle: "green round-sm", areaStyle: "blue", textStyle: "black" }, data: "25%" },
  { itemTag: "d", style: { tagStyle: "green round-sm", areaStyle: "blue", textStyle: "black" }, data: "25%" }
]

const Log = memo(() => {


  return (<Layout>
    <div className="text-primary h-full w-full flex flex-col  justify-center overflow-clip ">
    </div>
  </Layout>)
})

export default Log