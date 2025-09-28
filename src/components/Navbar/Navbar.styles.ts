import styled from "styled-components";

export const OpenApp = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  padding: 1rem;
  border-bottom: 1px solid #f9f9f9;

  p {
    color: #242424;
  }
`;

export const NavbarContainer = styled.nav`
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  flex-wrap: wrap;
  border: black;
  border-bottom: 1px solid #f9f9f9;
`;

export const NavbarLogo = styled.img`
  width: 150px;

  @media (max-width: 768px) {
    width: 90px;
  }
`;

export const NavbarProfileImg = styled.img`
  width: 100%;
  max-width: 2.5rem;
  height: 2.5rem;
  object-fit: cover;
  border-radius: 50%;

  @media (max-width: 768px) {
    width: 2rem;
    height: 2rem;
  }
`;

export const NavbarMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
`;

export const NavbarSearch = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: #f9f9f9;
  padding: 0.5rem 0.75rem;
  border-radius: 1.25rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const NavbarSearchInput = styled.input`
  color: #000;
  font-weight: 400;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.875rem;
`;

export const Write = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 768px) {
    display: none;
  }
`;
