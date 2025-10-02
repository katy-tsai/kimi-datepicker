# Kimi DatePicker

A modern, fully-featured date picker component built with React, TypeScript, and SCSS. Supports single date selection and date range selection with extensive customization options.

## Features

- 📅 **Single Date Picker** - Select individual dates
- 📆 **Date Range Picker** - Select start and end dates with visual range preview
- 🌍 **Multi-language Support** - Built-in support for English, Traditional Chinese, Simplified Chinese, and Japanese
- 🎨 **Customizable Formatting** - Flexible date format using tokens (YYYY, MM, DD, etc.)
- 🚫 **Disabled Dates** - Disable past dates, future dates, weekends, or custom date ranges
- ⚡ **Quick Selection** - Grid-based year and month selection for easy navigation
- 🎯 **Accessible** - Full keyboard navigation and ARIA attributes
- 💅 **Themeable** - Built with CSS variables for easy customization
- 📱 **Responsive** - Works seamlessly on all screen sizes

## Installation

```bash
npm install kimi-datepicker
```

## Usage

### Basic DatePicker

```tsx
import { useState } from 'react';
import { DatePicker } from 'kimi-datepicker';
import 'kimi-datepicker/dist/style.css';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <DatePicker
      value={selectedDate}
      onChange={setSelectedDate}
      placeholder="Select a date"
    />
  );
}
```

### DateRangePicker

```tsx
import { useState } from 'react';
import { DateRangePicker, DateRange } from 'kimi-datepicker';
import 'kimi-datepicker/dist/style.css';

function App() {
  const [selectedRange, setSelectedRange] = useState<DateRange | null>(null);

  return (
    <DateRangePicker
      value={selectedRange}
      onChange={setSelectedRange}
      placeholder="Select date range"
    />
  );
}
```

## Development

```bash
npm install
npm start
```

## Build

```bash
npm run build
```

## DatePicker Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `Date \| null` | `null` | The selected date |
| `onChange` | `(date: Date \| null) => void` | - | Callback when date changes |
| `placeholder` | `string` | `'Select a date'` | Input placeholder text |
| `format` | `string` | `'MM/DD/YYYY'` | Date format (e.g., 'YYYY-MM-DD', 'DD/MM/YYYY') |
| `disabled` | `boolean` | `false` | Disable the date picker |
| `clearable` | `boolean` | `false` | Show clear button |
| `minDate` | `Date` | - | Minimum selectable date |
| `maxDate` | `Date` | - | Maximum selectable date |
| `disabledDate` | `(date: Date) => boolean` | - | Custom function to disable specific dates |
| `disableWeekends` | `boolean` | `false` | Disable weekends (Saturday & Sunday) |
| `disablePast` | `boolean` | `false` | Disable all past dates |
| `disableFuture` | `boolean` | `false` | Disable all future dates |
| `locale` | `'en-US' \| 'zh-TW' \| 'zh-CN' \| 'ja-JP'` | `'en-US'` | Language locale |
| `firstDayOfWeek` | `0-6` | `0` | First day of week (0 = Sunday, 1 = Monday, etc.) |
| `className` | `string` | `''` | Additional CSS class |
| `onOpen` | `() => void` | - | Callback when calendar opens |
| `onClose` | `() => void` | - | Callback when calendar closes |

## DateRangePicker Props

All DatePicker props plus:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `DateRange \| null` | `null` | The selected date range |
| `onChange` | `(range: DateRange \| null) => void` | - | Callback when range changes |
| `separator` | `string` | `' ~ '` | Separator between start and end dates |

## Date Formatting

Use the following tokens for custom date formats:

| Token | Description | Example |
|-------|-------------|---------|
| `YYYY` | 4-digit year | 2025 |
| `YY` | 2-digit year | 25 |
| `MM` | 2-digit month | 01-12 |
| `M` | Month | 1-12 |
| `DD` | 2-digit day | 01-31 |
| `D` | Day | 1-31 |

### Format Examples

```tsx
// US Format
<DatePicker format="MM/DD/YYYY" />  // 09/30/2025

// European Format
<DatePicker format="DD/MM/YYYY" />  // 30/09/2025

// ISO Format
<DatePicker format="YYYY-MM-DD" />  // 2025-09-30

// Custom Format
<DatePicker format="YYYY/MM/DD" />  // 2025/09/30
```

## Locale Support

Built-in support for multiple languages:

```tsx
// English (US)
<DatePicker locale="en-US" />

// Traditional Chinese
<DatePicker locale="zh-TW" />

// Simplified Chinese
<DatePicker locale="zh-CN" />

// Japanese
<DatePicker locale="ja-JP" />
```

Each locale includes:
- Localized weekday names
- Localized month names
- Default date format for the locale
- Default first day of week

## Disabling Dates

### Disable Past Dates

```tsx
<DatePicker disablePast />
```

### Disable Future Dates

```tsx
<DatePicker disableFuture />
```

### Disable Weekends

```tsx
<DatePicker disableWeekends />
```

### Min/Max Date Range

```tsx
import dayjs from 'dayjs';

<DatePicker
  minDate={dayjs().toDate()}
  maxDate={dayjs().add(30, 'days').toDate()}
/>
```

### Custom Disabled Dates

```tsx
<DatePicker
  disabledDate={(date) => {
    // Disable all Mondays
    return date.getDay() === 1;
  }}
/>
```

### Combine Multiple Restrictions

```tsx
<DatePicker
  disablePast
  disableWeekends
  maxDate={dayjs().add(90, 'days').toDate()}
  disabledDate={(date) => {
    // Also disable the 13th of every month
    return date.getDate() === 13;
  }}
/>
```

## Advanced Examples

### Date Range with Restrictions

```tsx
import { useState } from 'react';
import dayjs from 'dayjs';
import { DateRangePicker, DateRange } from 'kimi-datepicker';
import 'kimi-datepicker/dist/style.css';

function BookingForm() {
  const [range, setRange] = useState<DateRange | null>(null);

  return (
    <DateRangePicker
      value={range}
      onChange={setRange}
      placeholder="Select booking dates"
      format="YYYY/MM/DD"
      minDate={dayjs().toDate()}
      maxDate={dayjs().add(1, 'year').toDate()}
      disableWeekends
      clearable
      locale="en-US"
    />
  );
}
```

### Multiple DatePickers

```tsx
function TravelForm() {
  const [departure, setDeparture] = useState<Date | null>(null);
  const [returnDate, setReturnDate] = useState<Date | null>(null);

  return (
    <>
      <DatePicker
        value={departure}
        onChange={setDeparture}
        placeholder="Departure date"
        minDate={dayjs().toDate()}
      />

      <DatePicker
        value={returnDate}
        onChange={setReturnDate}
        placeholder="Return date"
        minDate={departure || dayjs().toDate()}
        disabled={!departure}
      />
    </>
  );
}
```

## Styling & Theming

The component uses CSS variables for easy customization. Override these variables in your CSS:

```css
:root {
  --dp-primary-color: #1890ff;
  --dp-primary-hover: #40a9ff;
  --dp-primary-active: #096dd9;
  --dp-bg-color: #ffffff;
  --dp-bg-hover: #f5f5f5;
  --dp-bg-disabled: #f5f5f5;
  --dp-text-color: #262626;
  --dp-text-secondary: #8c8c8c;
  --dp-text-disabled: #bfbfbf;
  --dp-border-color: #d9d9d9;
  --dp-border-hover: #40a9ff;
  --dp-border-radius: 4px;
  --dp-spacing-xs: 4px;
  --dp-spacing-sm: 8px;
  --dp-spacing-md: 12px;
  --dp-spacing-lg: 16px;
  --dp-font-size-sm: 12px;
  --dp-font-size-md: 14px;
  --dp-font-size-lg: 16px;
  --dp-transition-fast: 0.2s;
}
```

## Keyboard Navigation

- **Tab/Shift+Tab**: Navigate between elements
- **Enter/Space**: Select date
- **Escape**: Close calendar

## Accessibility

The component follows WAI-ARIA best practices:
- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- Focus management

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **SCSS** - Styling with BEM methodology
- **dayjs** - Date manipulation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.