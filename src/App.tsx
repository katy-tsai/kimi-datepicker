
import { useState } from 'react';
import dayjs from 'dayjs';
import { DatePicker, DateRangePicker } from './components/DatePicker';
import type { DateRange } from './components/DatePicker';
import './scss/styles.scss';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedRange, setSelectedRange] = useState<DateRange | null>(null);

  return (
    <div style={{ padding: '50px' }}>
      <h1>Kimi DatePicker Demo</h1>

      <div style={{ marginTop: '20px' }}>
        <h2>DatePicker Example</h2>
        <DatePicker
          value={selectedDate}
          onChange={setSelectedDate}
          placeholder="Select a date"
          maxDate={dayjs().add(7, 'days').toDate()}
          format='YYYY/MM/DD'
          clearable
        />
      </div>
      {selectedDate && (
        <p style={{ marginTop: '20px' }}>
          Selected: {selectedDate.toLocaleDateString()}
        </p>
      )}

      <div style={{ marginTop: '40px' }}>
        <h2>DateRangePicker Example</h2>
        <DateRangePicker
          value={selectedRange}
          onChange={setSelectedRange}
          placeholder="Select date range"
          format='YYYY/MM/DD'
          clearable
        />
      </div>
      {selectedRange && selectedRange.startDate && selectedRange.endDate && (
        <p style={{ marginTop: '20px' }}>
          Selected Range: {selectedRange.startDate.toLocaleDateString()} ~ {selectedRange.endDate.toLocaleDateString()}
        </p>
      )}
    </div>

  );
}

export default App
