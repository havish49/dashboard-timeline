'use client';

import React, { useState } from 'react';

type Rule = {
  operator: '<' | '<=' | '>' | '>=' | '=' | 'between';
  value: number;
  value2?: number;
  color: string;
};

const Sidebar = ({
  onRuleChange,
}: {
  onRuleChange: (field: string, rules: Rule[]) => void;
}) => {
  const [field, setField] = useState('temperature_2m');
  const [rules, setRules] = useState<Rule[]>([]);

  const handleAddRule = () => {
    const newRule: Rule = {
      operator: '<',
      value: 10,
      color: 'red',
    };
    const updatedRules = [...rules, newRule];
    setRules(updatedRules);
    onRuleChange(field, updatedRules);
  };

  return (
    <div style={{ width: '250px', borderRight: '1px solid #ccc', padding: '1rem' }}>
      <h2>Sidebar</h2>
      <button onClick={handleAddRule}>Add Rule</button>
    </div>
  );
};

export default Sidebar;
