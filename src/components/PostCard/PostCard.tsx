import React, { useEffect, useState } from "react";
import {
  BoldText,
  Clapped,
  Post,
  PostContainer,
  PostContent,
  PostDescription,
  PostFooter,
  PostFooterItem,
  PostFooterItemDiv,
  PostFooterMobile,
  PostHeader,
  PostHeaderDesc,
  PostImage,
  PostProfileImage,
  PostTitle,
} from "./PostCard.styles";
import { BsThreeDots } from "react-icons/bs";
import { FaComment } from "react-icons/fa";
import { IoIosRemoveCircleOutline } from "react-icons/io";
import { MdOutlineBookmarkAdd } from "react-icons/md";
import { PiHandsClappingBold, PiStarFourFill } from "react-icons/pi";

interface PostCardProps {
  logo: string;
  company: string;
  writer?: string;
  title: string;
  isClapped: boolean;
  description: string;
  image: string;
  date: string;
  likes: string;
  comments: number;
}

const PostCard: React.FC<PostCardProps> = ({
  logo,
  company,
  writer,
  title,
  isClapped,
  description,
  image,
  date,
  likes,
  comments,
}) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Post>
      {isClapped && (
        <Clapped>
          <span>
            <PiHandsClappingBold />
          </span>
          <PostHeaderDesc>
            <BoldText>Trey Huffine</BoldText> clapped
          </PostHeaderDesc>
        </Clapped>
      )}

      <PostHeader>
        <PostProfileImage src={logo} alt="profile" />
        <PostHeaderDesc>
          in <BoldText>{company}</BoldText>{" "}
          {writer && (
            <>
              by <BoldText>{writer}</BoldText>
            </>
          )}
        </PostHeaderDesc>
      </PostHeader>

      <PostContainer>
        <PostContent>
          <PostTitle>{title}</PostTitle>
          <PostDescription>{description}</PostDescription>

          {!isMobile && (
            <PostFooter>
              <PostFooterItem>
                <PiStarFourFill color="gold" />
                <p>{date}</p>
                <PostFooterItemDiv>
                  <PiHandsClappingBold />
                  <p>{likes}</p>
                </PostFooterItemDiv>
                <PostFooterItemDiv>
                  <FaComment />
                  <p>{comments}</p>
                </PostFooterItemDiv>
              </PostFooterItem>

              <PostFooterItem>
                <IoIosRemoveCircleOutline size={20} />
                <MdOutlineBookmarkAdd size={20} />
                <BsThreeDots size={20} />
              </PostFooterItem>
            </PostFooter>
          )}
        </PostContent>
        <PostImage src={image} alt="image" />
      </PostContainer>

      {isMobile && (
        <PostFooterMobile>
          <PostFooterItem>
            <PiStarFourFill color="gold" />
            <p>{date}</p>
            <PostFooterItemDiv>
              <PiHandsClappingBold />
              <p>{likes}</p>
            </PostFooterItemDiv>
            <PostFooterItemDiv>
              <FaComment />
              <p>{comments}</p>
            </PostFooterItemDiv>
          </PostFooterItem>

          <PostFooterItem>
            <IoIosRemoveCircleOutline size={20} />
            <MdOutlineBookmarkAdd size={20} />
            <BsThreeDots size={20} />
          </PostFooterItem>
        </PostFooterMobile>
      )}
    </Post>
  );
};

export default PostCard;
