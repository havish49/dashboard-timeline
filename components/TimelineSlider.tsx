type TimelineSliderProps = {
  selectedTime: string;
  setSelectedTime: (time: string) => void;
};

const TimelineSlider: React.FC<TimelineSliderProps> = ({ selectedTime, setSelectedTime }) => {
  // Example: update time when slider moves
  const handleChange = (value: number) => {
    const date = new Date(2024, 0, 1, value); // Jan 1, 2024, hour = value
    const iso = date.toISOString().slice(0, 16); // format: 'YYYY-MM-DDTHH:mm'
    setSelectedTime(iso);
  };

  return (
    <>
      <p>Selected: {selectedTime}</p>
      <input type="range" min={0} max={23} value={new Date(selectedTime).getHours()} onChange={(e) => handleChange(Number(e.target.value))} />
    </>
  );
};

export default TimelineSlider;
