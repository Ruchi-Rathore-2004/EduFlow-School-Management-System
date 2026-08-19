import styled from 'styled-components';
import { Button } from '@mui/material';

export const RedButton = styled(Button)`
  && {
    background-color: #ef4444;
    color: white;
    margin-left: 4px;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 16px;
    &:hover {
      background-color: #dc2626;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.25);
    }
  }
`;

export const BlackButton = styled(Button)`
  && {
    background-color: #0f172a;
    color: white;
    margin-left: 4px;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 16px;
    &:hover {
      background-color: #1e293b;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.25);
    }
  }
`;

export const DarkRedButton = styled(Button)`
  && {
    background-color: #991b1b;
    color: white;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 16px;
    &:hover {
      background-color: #7f1d1d;
      box-shadow: 0 4px 12px rgba(153, 27, 27, 0.25);
    }
  }
`;

export const BlueButton = styled(Button)`
  && {
    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
    color: #fff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 16px;
    &:hover {
      background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%);
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }
  }
`;

export const PurpleButton = styled(Button)`
  && {
    background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%);
    color: #fff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 16px;
    &:hover {
      background: linear-gradient(135deg, #4338ca 0%, #3730a3 100%);
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.35);
    }
  }
`;

export const LightPurpleButton = styled(Button)`
  && {
    background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
    color: #fff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 8px 20px;
    box-shadow: 0 4px 14px rgba(99, 102, 241, 0.3);
    &:hover {
      background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%);
      box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
    }
  }
`;

export const GreenButton = styled(Button)`
  && {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: #fff;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 16px;
    &:hover {
      background: linear-gradient(135deg, #059669 0%, #047857 100%);
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    }
  }
`;

export const BrownButton = styled(Button)`
  && {
    background-color: #475569;
    color: white;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 16px;
    &:hover {
      background-color: #334155;
      box-shadow: 0 4px 12px rgba(71, 85, 105, 0.25);
    }
  }
`;

export const IndigoButton = styled(Button)`
  && {
    background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
    color: white;
    border-radius: 10px;
    font-weight: 600;
    text-transform: none;
    padding: 6px 16px;
    &:hover {
      background: linear-gradient(135deg, #4f46e5 0%, #3730a3 100%);
      box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
    }
  }
`;
