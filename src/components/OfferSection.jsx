import React from 'react';

const offers = [
  { id: 1, title: 'Flat 10% off on electronics', code: 'ELEC10' },
  { id: 2, title: 'Buy 1 Get 1 on clothing', code: 'B1G1CLOTH' },
  { id: 3, title: 'Free shipping over $50', code: 'FREESHIP' }
];

export default function OfferSection() {
  return (
    <div className="container my-3">
      <h4>Offers</h4>
      <div className="d-flex gap-3">
        {offers.map(o => (
          <div key={o.id} className="p-3 border rounded" style={{ minWidth: 220 }}>
            <h6>{o.title}</h6>
            <div className="small text-muted">Code: <strong>{o.code}</strong></div>
          </div>
        ))}
      </div>
    </div>
  );
}
