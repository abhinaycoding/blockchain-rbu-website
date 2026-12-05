import React from 'react';
import styled from 'styled-components';

const Loader = ({ progress = 0, status = 'INITIALIZING PRISM NODE' }) => {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <StyledWrapper>
      <div className="boxes" aria-hidden="true">
        <div className="box">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="box">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="box">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="box">
          <div />
          <div />
          <div />
          <div />
        </div>
      </div>

      <div className="text-container">
        <span className="bracket">[</span>
        <span className="text">BLOCKCHAIN RBU</span>
        <span className="bracket">]</span>
      </div>

      {/* Real Functional Progress Bar */}
      <div className="bar-wrap" role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100}>
        <div className="bar-track">
          <div className="bar-fill" style={{ width: `${clamped}%` }} />
        </div>
        <div className="bar-meta">
          <span className="loading-status">{status}</span>
          <span className="loading-pct">{clamped}%</span>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #07080b;
  padding: 0 24px;
  width: 100%;

  .text-container {
    margin-top: 76px;
    font-family: "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace;
    font-size: clamp(14px, 3.5vw, 18px);
    letter-spacing: 0.32em;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .text-container .bracket {
    color: #2A5BFF;
    opacity: 0.85;
    font-weight: 400;
  }

  .text-container .text {
    background: linear-gradient(90deg, #fafafa, #2A5BFF, #fafafa);
    background-size: 200% auto;
    color: transparent;
    -webkit-background-clip: text;
    background-clip: text;
    animation: shine 2.8s linear infinite;
    font-weight: 700;
  }

  .bar-wrap {
    margin-top: 26px;
    width: min(320px, 82vw);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .bar-track {
    width: 100%;
    height: 3px;
    background: rgba(250, 250, 250, 0.1);
    border-radius: 999px;
    overflow: hidden;
  }

  .bar-fill {
    height: 100%;
    background: linear-gradient(90deg, #2A5BFF, #6b8cff);
    border-radius: 999px;
    box-shadow: 0 0 14px rgba(42, 91, 255, 0.7);
    transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .bar-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-family: "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  .loading-status {
    color: #9a9da3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .loading-pct {
    color: #fafafa;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    flex-shrink: 0;
  }

  @keyframes shine {
    to { background-position: 200% center; }
  }

  .boxes {
    --size: 32px;
    --duration: 800ms;
    height: calc(var(--size) * 2);
    width: calc(var(--size) * 3);
    position: relative;
    transform-style: preserve-3d;
    transform-origin: 50% 50%;
    margin-top: calc(var(--size) * 1.5 * -1);
    transform: rotateX(60deg) rotateZ(45deg) rotateY(0deg) translateZ(0px);
  }

  .boxes .box {
    width: var(--size);
    height: var(--size);
    top: 0;
    left: 0;
    position: absolute;
    transform-style: preserve-3d;
  }

  .boxes .box:nth-child(1) {
    transform: translate(100%, 0);
    animation: box1 var(--duration) linear infinite;
  }

  .boxes .box:nth-child(2) {
    transform: translate(0, 100%);
    animation: box2 var(--duration) linear infinite;
  }

  .boxes .box:nth-child(3) {
    transform: translate(100%, 100%);
    animation: box3 var(--duration) linear infinite;
  }

  .boxes .box:nth-child(4) {
    transform: translate(200%, 0);
    animation: box4 var(--duration) linear infinite;
  }

  .boxes .box > div {
    --background: #2A5BFF;
    --top: auto;
    --right: auto;
    --bottom: auto;
    --left: auto;
    --translateZ: calc(var(--size) / 2);
    --rotateY: 0deg;
    --rotateX: 0deg;
    position: absolute;
    width: 100%;
    height: 100%;
    background: var(--background);
    top: var(--top);
    right: var(--right);
    bottom: var(--bottom);
    left: var(--left);
    transform: rotateY(var(--rotateY)) rotateX(var(--rotateX)) translateZ(var(--translateZ));
  }

  .boxes .box > div:nth-child(1) {
    --top: 0;
    --left: 0;
  }

  .boxes .box > div:nth-child(2) {
    --background: #1738b5;
    --right: 0;
    --rotateY: 90deg;
  }

  .boxes .box > div:nth-child(3) {
    --background: #4e78ff;
    --rotateX: -90deg;
  }

  .boxes .box > div:nth-child(4) {
    --background: #fafafa;
    --top: 0;
    --left: 0;
    --translateZ: calc(var(--size) * 3 * -1);
  }

  @keyframes box1 {
    0%, 50% { transform: translate(100%, 0); }
    100% { transform: translate(200%, 0); }
  }

  @keyframes box2 {
    0% { transform: translate(0, 100%); }
    50% { transform: translate(0, 0); }
    100% { transform: translate(100%, 0); }
  }

  @keyframes box3 {
    0%, 50% { transform: translate(100%, 100%); }
    100% { transform: translate(0, 100%); }
  }

  @keyframes box4 {
    0% { transform: translate(200%, 0); }
    50% { transform: translate(200%, 100%); }
    100% { transform: translate(100%, 100%); }
  }
`;

export default Loader;
