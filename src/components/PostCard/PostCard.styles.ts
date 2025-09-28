import styled from "styled-components";

export const Post = styled.div`
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #fafafa;
`;

export const Clapped = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  width: fit-content;

  span {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;

    &::after {
      content: "";
      display: block;
      width: 1px;
      height: 0.875rem;
      background: #f2f2f2;
      margin: 0.5rem 0;
    }
  }
`;

export const PostHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

export const PostProfileImage = styled.img`
  width: 1.25rem;
  height: 1.25rem;
  object-fit: cover;
`;

export const BoldText = styled.b`
  color: #242424;
  font-weight: 500;
  text-transform: capitalize;
`;

export const PostContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const PostImage = styled.img`
  width: 10rem;
  height: 7rem;
  object-fit: cover;

  @media (max-width: 425px) {
    width: 4rem;
    height: 3rem;
  }
`;

export const PostContent = styled.div`
  width: 100%;
  max-width: 550px;

  @media (max-width: 768px) {
    max-width: 470px;
  }
  @media (max-width: 425px) {
    max-width: 250px;
  }

  @media (max-width: 320px) {
    max-width: 180px;
  }
`;
export const PostTitle = styled.h1`
  font-size: 1.875rem;
  margin-bottom: 0.5rem;
  color: #000;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }

  @media (max-width: 425px) {
    font-size: 1.125rem;
  }
`;

export const PostHeaderDesc = styled.p`
  color: #6b6b6b;
  font-size: 0.875rem;

  @media (max-width: 425px) {
    font-size: 0.75rem;
  }
`;

export const PostDescription = styled.p`
  color: #666;
  margin-bottom: 1.5rem;

  @media (max-width: 425px) {
    font-size: 0.875rem;
  }
`;

export const PostFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.875rem;
`;

export const PostFooterItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const PostFooterItemDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

export const PostFooterMobile = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.75rem;
  width: 100%;
  margin-top: 1.25rem;
`;
