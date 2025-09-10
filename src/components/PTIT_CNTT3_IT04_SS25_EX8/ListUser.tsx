
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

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
export default function ListUser() {
    const [users, setUsers] = useState<any>(user);

    const navigate1 = useNavigate();
    const handleClick = () => {
        navigate1("/UserDetail")
    }
    return (
        <div>
            {users.map((item: any) => {
                return (
                    <tr>
                        <td>{item.id}</td>
                        <td>{item.userName}</td>
                        <td>{item.address}</td>
                        <td><button onClick={handleClick}>xem chi tiet</button></td>
                    </tr>
                )
            })}
        </div>
    )
}
