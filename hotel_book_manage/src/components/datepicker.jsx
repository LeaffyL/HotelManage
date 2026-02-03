import { DatePicker as AntDatePicker, Space } from 'antd';
import { CalendarOutlined } from '@ant-design/icons';
import React, { useState } from 'react';
import dayjs from 'dayjs';

const { RangePicker } = AntDatePicker;

function HotelDatePicker({passDate,placeholder}) {
  const [nights, setNights] = useState(0);
  const onDateChange = (values) => {
    if (values && values[0] && values[1]) {
      const dateStrings = [
      values[0].format('YYYY-MM-DD'), 
      values[1].format('YYYY-MM-DD')
    ];
      passDate(dateStrings);
      const period = values[1].diff(values[0], 'day');
      setNights(period);
    } else {
      setNights(0);
    }
  };

  const disabledDate = (current) => {
    return current && current < dayjs().startOf('day');
  };

  return (
    <div className="flex items-center gap-4 p-2 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300 w-fit">
      <div className="pl-3 text-gray-400">
        <CalendarOutlined style={{ fontSize: '18px' }} />
      </div>

      <RangePicker
        size="large"
        variant="unstyled"
        disabledDate={disabledDate}
        onChange={onDateChange}
        placeholder={[placeholder?.start || '入住日期',placeholder.end ||  '离店日期']}
        className="hover:bg-gray-50 transition-colors"
        style={{ 
          width: '320px', 
          border: 'none',
          paddingLeft: '8px'
        }}
      />

      <div className="flex items-center pr-3">
        {nights > 0 ? (
          <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold animate-in fade-in zoom-in duration-300">
            {nights} 晚
          </div>
        ) : (
          <div className="text-gray-300 text-xs italic">请选择日期</div>
        )}
      </div>
    </div>
  );
}

export default HotelDatePicker;