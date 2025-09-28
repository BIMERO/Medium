import React from "react";
import {
  FollowCardBtn,
  FollowCardCompanyImg,
  FollowCardContainer,
  FollowCardContent,
  FollowCardContentDiv,
  FollowCardDesc,
  FollowCardProfileImg,
  FollowCardTitle,
  FollowCardType,
} from "./FollowCard.styles";

interface FollowCardProps {
  profile: string;
  name: string;
  type?: string;
  desc: string;
  isProfile: boolean;
}

const FollowCard: React.FC<FollowCardProps> = ({
  profile,
  name,
  type,
  desc,
  isProfile,
}) => {
  return (
    <FollowCardContainer>
      <FollowCardContent>
        {isProfile ? (
          <FollowCardProfileImg src={profile} alt="profile" />
        ) : (
          <FollowCardCompanyImg src={profile} alt="company" />
        )}
        <FollowCardContentDiv>
          <div>
            <FollowCardTitle>{name}</FollowCardTitle>
            <FollowCardType>{type}</FollowCardType>
          </div>
          <FollowCardDesc>{desc}</FollowCardDesc>
        </FollowCardContentDiv>
      </FollowCardContent>
      <FollowCardBtn>Follow</FollowCardBtn>
    </FollowCardContainer>
  );
};

export default FollowCard;
