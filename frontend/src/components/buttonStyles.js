import styled from 'styled-components';
import { Button } from '@mui/material';

export const RedButton = styled(Button)`
  && {
    background-color: #ef4444;
    color: #ffffff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 14px;
    box-shadow: none;
    transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    &:hover {
      background-color: #dc2626;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.25);
    }
  }
`;

export const BlackButton = styled(Button)`
  && {
    background-color: #0f172a;
    color: #ffffff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 14px;
    box-shadow: none;
    transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    &:hover {
      background-color: #1e293b;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.2);
    }
  }
`;

export const DarkRedButton = styled(Button)`
  && {
    background-color: #b91c1c;
    color: #ffffff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 14px;
    box-shadow: none;
    &:hover {
      background-color: #991b1b;
      box-shadow: 0 4px 12px rgba(185, 28, 28, 0.25);
    }
  }
`;

export const BlueButton = styled(Button)`
  && {
    background-color: #eff6ff;
    color: #2563eb;
    border: 1px solid rgba(59, 130, 246, 0.25);
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 14px;
    box-shadow: none;
    transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    &:hover {
      background-color: #2563eb;
      color: #ffffff;
      border-color: #2563eb;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.22);
    }
  }
`;

export const PurpleButton = styled(Button)`
  && {
    background-color: #eef2ff;
    color: #4f46e5;
    border: 1px solid rgba(99, 102, 241, 0.25);
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 14px;
    box-shadow: none;
    transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    &:hover {
      background-color: #4f46e5;
      color: #ffffff;
      border-color: #4f46e5;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.25);
    }
  }
`;

export const LightPurpleButton = styled(Button)`
  && {
    background-color: #4f46e5;
    color: #ffffff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 8px 18px;
    box-shadow: 0 2px 8px rgba(79, 70, 229, 0.25);
    transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    &:hover {
      background-color: #4338ca;
      box-shadow: 0 6px 16px rgba(79, 70, 229, 0.32);
    }
  }
`;

export const GreenButton = styled(Button)`
  && {
    background-color: #4f46e5;
    color: #ffffff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 8px 18px;
    box-shadow: 0 2px 8px rgba(79, 70, 229, 0.22);
    transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    &:hover {
      background-color: #4338ca;
      box-shadow: 0 6px 16px rgba(79, 70, 229, 0.3);
    }
  }
`;

export const BrownButton = styled(Button)`
  && {
    background-color: #475569;
    color: #ffffff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 14px;
    box-shadow: none;
    &:hover {
      background-color: #334155;
    }
  }
`;

export const IndigoButton = styled(Button)`
  && {
    background-color: #4f46e5;
    color: #ffffff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 8px 18px;
    box-shadow: 0 2px 8px rgba(79, 70, 229, 0.22);
    &:hover {
      background-color: #4338ca;
      box-shadow: 0 6px 16px rgba(79, 70, 229, 0.3);
    }
  }
`;
