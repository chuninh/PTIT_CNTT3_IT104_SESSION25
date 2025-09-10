
import { useParams } from 'react-router-dom'
const user = [
    {
        id: 1,
        userName: "ninh",
        address: "ha noi",

    },
    {
        id: 2,
        userName: "ngoc",
        address: "ha noi"
    },
    {
        id: 3,
        userName: "tu",
        address: "ha noi"

    }
]
export default function ProductDetail() {
    const param= useParams();
    console.log("param",param);
    const result= user.filter((item:any)=>item.id==param.id);
    console.log("result",result);
    
    
     
  return (
    <div>
      <h1>Trang chi tiết nguoi dung</h1>
      <h2>tên nguoi dung : {result[0].userName}</h2>

    </div>
  )
}