import styled from "styled-components";

export const FollowCardContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
`;

export const FollowCardContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
`;

export const FollowCardProfileImg = styled.img`
  width: 2.5rem;
  height: 2.5rem;
  object-fit: cover;
  border-radius: 50%;
`;

export const FollowCardCompanyImg = styled.img`
  width: 2.5rem;
  height: 2.5rem;
  object-fit: cover;
  background: #f2f2f2;
`;

export const FollowCardType = styled.p`
  font-size: 0.875rem;
  margin-bottom: 0.75rem;
`;
export const FollowCardContentDiv = styled.div`
  width: 100%;
  max-width: 144px;
`;

export const FollowCardTitle = styled.h3`
  font-size: 1rem;
  margin-bottom: 0.25rem;
`;

export const FollowCardDesc = styled.p`
  font-size: 0.75rem;
`;

export const FollowCardBtn = styled.button`
  border: 1px solid rgb(36, 36, 36);
  background: transparent;
  color: #242424;
  padding: 0.5rem 0.75rem;
  border-radius: 1.5rem;
`;
