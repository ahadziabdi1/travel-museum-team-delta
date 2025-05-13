import React, { useState, useEffect } from 'react';
import { Form, InputGroup } from 'react-bootstrap';

export default function DimensionInput({ formData, handleChange, name }) {
  // 1a) grab the raw stored string, defaulting to empty
  const dimsRaw = formData[name] || '';
  // 1b) strip any “cm” (case‐insensitive)
  const dims    = dimsRaw.replace(/cm/gi, '').trim();

  const [w, setW] = useState('');
  const [h, setH] = useState('');

  useEffect(() => {
    // split on ascii “x” or unicode “×”, ignoring spaces
    const [left = '', right = ''] = dims.split(/\s*[x×]\s*/i).map(s => s.trim());
    setW(left);
    setH(right);
  }, [dims]);

  const onChangeW = e => {
    const newW = e.target.value;
    setW(newW);
    // store back as “W x H” (no “cm”)
    handleChange({ target: { name, value: `${newW} x ${h}` } });
  };

  const onChangeH = e => {
    const newH = e.target.value;
    setH(newH);
    handleChange({ target: { name, value: `${w} x ${newH}` } });
  };

  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <InputGroup>
        <Form.Control
          type="number"
          placeholder="W"
          value={w}
          onChange={onChangeW}
        />
        <InputGroup.Text>cm</InputGroup.Text>
      </InputGroup>
      <InputGroup>
        <Form.Control
          type="number"
          placeholder="H"
          value={h}
          onChange={onChangeH}
        />
        <InputGroup.Text>cm</InputGroup.Text>
      </InputGroup>
    </div>
  );
}
