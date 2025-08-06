'use client';

import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import TimelineSlider from '@/components/TimelineSlider';
import Sidebar from '@/components/Sidebar';

const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
});

export default function Home() {
  const [rulesByField, setRulesByField] = useState<any>({});
  const [selectedTime, setSelectedTime] = useState<string>('2024-01-01T00:00');

  const handleRuleChange = (field: string, rules: any[]) => {
    setRulesByField((prev: any) => ({
      ...prev,
      [field]: rules,
    }));
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar onRuleChange={handleRuleChange} />
      <div style={{ flex: 1, padding: '1rem' }}>
        <h1 style={{ textAlign: 'center' }}>Dashboard</h1>
        <TimelineSlider selectedTime={selectedTime} setSelectedTime={setSelectedTime} />
        <Map selectedTime={selectedTime} />
      </div>
    </div>
  );
}
