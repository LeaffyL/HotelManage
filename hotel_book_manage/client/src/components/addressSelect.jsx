import { Cascader, Card, Space, Button } from 'antd';
import options from 'china-division/dist/pc-code.json';

export default function AddrssSelect({recieveAddress}){
    const onChange = (value, selectedAddress) => {
        console.log("子组件触发了！选中的值是：", value);
        const labels = selectedAddress ? selectedAddress.map((add) => add.name) : [];
        if(recieveAddress) {
            console.log('recieve')
            recieveAddress({
                codes: value,
                labels: labels
            });
        }
    }
    return(
        <Cascader
        options= {options}
        fieldNames={{ label: 'name', value: 'code',children: 'children'}}
        onChange={onChange}
        placeholder="请选择地区"
        changeOnSelect
        showSearch
        style={{width: '100%'}}
        >

        </Cascader>
    )
}