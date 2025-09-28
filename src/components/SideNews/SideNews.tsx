import React from "react";
import StaffPickCard from "../StaffPickCard/StaffPickCard";
import staffPickPosts from "../../data/staffPicks";
import {
  SideNewsContainer,
  SideNewsFollow,
  SideNewsFooter,
  SideNewsHeader,
  SideNewsSection,
  SideNewsTopic,
  SideNewsTopics,
} from "./SideNews.styles";
import FollowCard from "../FollowCard/FollowCard";
import whoToFollow from "../../data/follow";
import { MdOutlineBookmarkAdd } from "react-icons/md";

const recommendedTopics = [
  "Data Science",
  "React",
  "Coding",
  "Mental Health",
  "UX",
  "Python",
  "Productivity",
];

const SideNews = () => {
  return (
    <SideNewsContainer>
      <SideNewsSection>
        <SideNewsHeader>Staff Picks</SideNewsHeader>
        {staffPickPosts.map((post) => {
          return (
            <StaffPickCard
              logo={post.logo}
              company={post.company}
              writer={post.writer}
              isStar={post.isStar}
              isProfile={post.isProfile}
              title={post.title}
              date={post.date}
            />
          );
        })}

        <small>See the full list</small>
      </SideNewsSection>

      <SideNewsSection>
        <SideNewsHeader>Recommended topics</SideNewsHeader>
        <SideNewsTopics>
          {recommendedTopics.map((topic) => {
            return <SideNewsTopic>{topic}</SideNewsTopic>;
          })}
        </SideNewsTopics>

        <small>See more topics</small>
      </SideNewsSection>

      <SideNewsSection>
        <SideNewsHeader>Who to follow</SideNewsHeader>
        <SideNewsFollow>
          {whoToFollow.map((follow) => {
            return (
              <FollowCard
                profile={follow.profile}
                name={follow.name}
                desc={follow.desc}
                type={follow.type}
                isProfile={follow.isProfile}
              />
            );
          })}
        </SideNewsFollow>

        <small>See more suggestions</small>
      </SideNewsSection>

      <SideNewsSection>
        <SideNewsHeader>Reading list</SideNewsHeader>
        <SideNewsFooter>
          Click the <MdOutlineBookmarkAdd /> on any story to easily add it to
          your reading list or a custom list that you can share.
        </SideNewsFooter>
        <small>
          Help Status About Careers Press Blog Privacy Rules Term Text to speech
        </small>
      </SideNewsSection>
    </SideNewsContainer>
  );
};

export default SideNews;
