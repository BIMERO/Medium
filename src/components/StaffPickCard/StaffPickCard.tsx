import React from "react";
import {
  BoldText,
  PostFooterItem,
  PostHeader,
  PostHeaderDesc,
  PostProfileImage,
} from "../PostCard/PostCard.styles";
import {
  StaffPickContainer,
  StaffPickHeader,
  StaffPickProfileImg,
  StaffPickTitle,
} from "./StaffPickCard.styles";
import { PiStarFourFill } from "react-icons/pi";

interface StaffPickCardProps {
  logo: string;
  isProfile: boolean;
  company?: string;
  writer?: string;
  title: string;
  isStar: boolean;
  date: string;
}

const StaffPickCard: React.FC<StaffPickCardProps> = ({
  logo,
  isProfile,
  company,
  writer,
  title,
  isStar,
  date,
}) => {
  return (
    <StaffPickContainer>
      <StaffPickHeader>
        {isProfile ? (
          <StaffPickProfileImg src={logo} alt="profile" />
        ) : (
          <PostProfileImage src={logo} alt="profile" />
        )}

        <div>
          {company && (
            <>
              in <BoldText>{company}</BoldText> by{" "}
            </>
          )}

          {writer && (
            <>
              <BoldText>{writer}</BoldText>
            </>
          )}
        </div>
      </StaffPickHeader>

      <StaffPickTitle>{title}</StaffPickTitle>

      <PostFooterItem>
        {isStar && <PiStarFourFill color="gold" />}
        <small>{date}</small>
      </PostFooterItem>
    </StaffPickContainer>
  );
};

export default StaffPickCard;
