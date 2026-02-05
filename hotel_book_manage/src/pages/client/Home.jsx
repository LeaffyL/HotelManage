import React, { useState } from 'react';
import HotelDatePicker from '../../components/datepicker';
import AddrssSelect from '../../components/addressSelect';
import { Button, Card } from 'antd';
import { useNavigate, Link } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    const [dates, setDates] = useState({ start: '', end: '' });
    const [address, setAddress] = useState('上海');
    const [name, setName] = useState('');
    const [selectedHint, setSelectedHint] = useState('');

    const handleDate = (dateStrings) => {
        const s = dateStrings && dateStrings[0] ? dateStrings[0] : '';
        const e = dateStrings && dateStrings[1] ? dateStrings[1] : '';
        setDates({ start: s || '', end: e || '' });
        if (s && e) {
            try {
                const dayjs = require('dayjs');
                const nights = dayjs(e).diff(dayjs(s), 'day');
                setSelectedHint(`${s} - ${e} ，共 ${nights} 晚`);
            } catch (err) {
                setSelectedHint(`${s} - ${e}`);
            }
        } else {
            setSelectedHint('');
        }
    };

    const handleAddress = (obj) => setAddress((obj && obj.labels && obj.labels.join(' ')) || address);

    const onSearch = () => {
        navigate('/HotelList', { state: { startAndEnd: dates, address, name } });
    };

    return (
        <div style={{ padding: 12, maxWidth: 420, margin: '0 auto' }}>
            {/* 广告置顶 */}
            <div style={{ marginBottom: 12 }}>
                <Card style={{ borderRadius: 10 }}>
                    <div style={{ height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>横幅广告 / 推荐位</div>
                </Card>
            </div>

            <Card style={{ borderRadius: 10, padding: 12 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ width: 140 }}>
                        <AddrssSelect recieveAddress={handleAddress} />
                    </div>
                    <input
                        className="ant-input"
                        placeholder="位置/品牌/酒店"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ flex: 1, border: '1px solid #d9d9d9', padding: '8px 10px', borderRadius: 6 }}
                    />
                    <Button type="text" style={{ padding: 6 }}>⚙</Button>
                </div>

                <div style={{ marginBottom: 12 }}>
                    <HotelDatePicker passDate={handleDate} placeholder={{ start: '入住日期', end: '离店日期' }} />
                </div>

                {/* 选好日期后的提示显示在日期选择下面，搜索按钮上方 */}
                {selectedHint && (
                    <div style={{ fontSize: 13, color: '#666', marginBottom: 12 }}>{selectedHint}</div>
                )}

                <div>
                    <Button type="primary" block size="large" style={{ borderRadius: 6, background: '#1677ff', borderColor: '#1677ff' }} onClick={onSearch}>查询</Button>
                </div>
            </Card>
        </div>
    );
}