import styled from "styled-components";

export const HomeSection = styled.section`
  width: 100%;
  padding: 3.75rem 1.25rem;
  border-right: 1px solid #fafafa;
  height: 100%;
  min-height: 100vh;
`;

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: auto;
  width: 100%;
  max-width: 75%;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

export const HomeHeader = styled.header`
  display: flex;
  align-items: center;
  gap: 1.25rem;
  border-bottom: 1px solid #fafafa;
  margin-bottom: 2rem;
  padding-bottom: 1rem;

  @media (max-width: 425px) {
    font-size: 0.875rem;
  }
`;

export const HomeHeaderActive = styled.p`
  font-weight: 500;
  position: relative;

  &::after {
    content: "";
    display: block;
    width: 100%;
    height: 1px;
    background: #000;
    transition: all 0.3s ease-in-out;
    position: absolute;
    bottom: -1rem;
    left: 0;
  }
`;

export const HomePosts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
`;
