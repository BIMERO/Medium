import styled from "styled-components";

export const SideNewsContainer = styled.div`
  width: 100%;
  max-width: 370px;
  padding: 3.75rem 2.25rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const SideNewsSection = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 2rem;
`;

export const SideNewsHeader = styled.h2`
  font-size: 1rem;
  margin-bottom: 1rem;
`;

export const SideNewsTopics = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
`;

export const SideNewsTopic = styled.p`
  color: #242424;
  background: #f2f2f2;
  font-size: 0.875rem;
  padding: 0.5rem 1rem;
  border-radius: 1.25rem;
  width: fit-content;
  font-weight: 400;
`;

export const SideNewsFollow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
`;

export const SideNewsFooter = styled.p`
  margin-bottom: 2rem;
  font-size: 0.875rem;
`;
