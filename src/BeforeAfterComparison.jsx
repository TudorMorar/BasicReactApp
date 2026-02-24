import React, { useState } from 'react';
import CompareImage from 'react-compare-image';
import './BeforeAfterComparison.css';

const BeforeAfterComparison = () => {
  const beforePath = '/assets/Before.jpg';
  const afterPath = '/assets/After.jpg';
  const [sliderPosition, setSliderPosition] = useState(0.5);

  return (
    <div className="comparison-container">
      <div className="label-overlay">
        <span
          className={`label-left ${sliderPosition > 0.5 ? 'active' : ''}`}
        >
          Înainte
        </span>
        <span
          className={`label-right ${sliderPosition <= 0.5 ? 'active' : ''}`}
        >
          După
        </span>
      </div>

      <CompareImage
        leftImage={beforePath}
        rightImage={afterPath}
        sliderLineColor="#00346b"
        sliderPositionPercentage={sliderPosition}
        onSliderPositionChange={(pos) => setSliderPosition(pos)}
      />

      <p className="comparison-caption">
        Rezultatul curățeniei: imaginea din stânga este <strong>înainte</strong>, iar cea din dreapta <strong>după</strong>.
      </p>
    </div>
  );
};

export default BeforeAfterComparison;