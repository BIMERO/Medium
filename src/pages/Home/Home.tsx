import React from "react";

import {
  HomeContainer,
  HomeHeader,
  HomeHeaderActive,
  HomePosts,
  HomeSection,
} from "./Home.styles";
import mediumPosts from "../../data/posts";
import PostCard from "../../components/PostCard/PostCard";

const Home = () => {
  return (
    <HomeSection>
      <HomeContainer>
        <HomeHeader>
          <HomeHeaderActive>For you</HomeHeaderActive>
          <p>Featured</p>
        </HomeHeader>

        <HomePosts>
          {mediumPosts.map((post) => {
            return (
              <PostCard
                title={post.title}
                description={post.description}
                image={post.image}
                date={post.date}
                likes={post.likes}
                comments={post.comments}
                logo={post.logo}
                company={post.company}
                writer={post.writer}
                isClapped={post.isClapped}
              />
            );
          })}
        </HomePosts>
      </HomeContainer>
    </HomeSection>
  );
};

export default Home;
