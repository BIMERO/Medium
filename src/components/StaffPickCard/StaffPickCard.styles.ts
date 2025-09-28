import styled from "styled-components";

export const StaffPickContainer = styled.div`
  margin-bottom: 1.5rem;
`;

export const StaffPickHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.75rem;

  div {
    color: #6b6b6b;
  }
`;

export const StaffPickProfileImg = styled.img`
  width: 1.25rem;
  height: 1.25rem;
  object-fit: cover;
  border-radius: 50%;
`;

export const StaffPickTitle = styled.h2`
  font-size: 1rem;
  margin-bottom: 0.5rem;
  color: #000;
`;
