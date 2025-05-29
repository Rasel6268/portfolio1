import React from "react";

const Blog = () => {
  return (
    <div
      id="blogs"
      class="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      <div class="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20"></div>

      <div class="flex justify-center -translate-y-[1px]">
        <div class="w-3/4">
          <div class="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
        </div>
      </div>

      <div class="flex justify-center my-5 lg:py-8">
        <div class="flex items-center">
          <span class="w-24 h-[2px] bg-[#1a1443]"></span>
          <span class="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Blogs
          </span>
          <span class="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
        <div class="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group">
          <div class="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
           
          </div>
          <div class="p-2 sm:p-3 flex flex-col">
            <div class="flex justify-between items-center text-[#16f2b3] text-sm">
              <p>2 years ago</p>
              <div class="flex items-center gap-3">
                <p class="flex items-center gap-1">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"
                    ></path>
                  </svg>
                  <span>20</span>
                </p>
                <p class="flex items-center gap-1">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 512 512"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M448 0H64C28.7 0 0 28.7 0 64v288c0 35.3 28.7 64 64 64h96v84c0 9.8 11.2 15.5 19.1 9.7L304 416h144c35.3 0 64-28.7 64-64V64c0-35.3-28.7-64-64-64z"></path>
                  </svg>
                  <span>2</span>
                </p>
              </div>
            </div>
            <a
              target="_blank"
              href="https://dev.to/said7388/how-does-chatgpt-generate-human-like-text-4h07"
            >
              <p class="my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-500">
                How does ChatGPT generate human-like text?
              </p>
            </a>
            <p class="mb-2 text-sm text-[#16f2b3]">3 Min Read</p>
            <p class="text-sm lg:text-base text-[#d3d8e8] pb-3 lg:pb-6 line-clamp-3">
              ChatGPT, developed by OpenAI, is a cutting-edge language model
              that has made a significant impact in...
            </p>
          </div>
        </div>

        <div class="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group">
          <div class="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
            
          </div>
          <div class="p-2 sm:p-3 flex flex-col">
            <div class="flex justify-between items-center text-[#16f2b3] text-sm">
              <p>9 months ago</p>
              <div class="flex items-center gap-3">
                <p class="flex items-center gap-1">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"
                    ></path>
                  </svg>
                  <span>155</span>
                </p>
                <p class="flex items-center gap-1">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 512 512"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M448 0H64C28.7 0 0 28.7 0 64v288c0 35.3 28.7 64 64 64h96v84c0 9.8 11.2 15.5 19.1 9.7L304 416h144c35.3 0 64-28.7 64-64V64c0-35.3-28.7-64-64-64z"></path>
                  </svg>
                  <span>28</span>
                </p>
              </div>
            </div>
            <a
              target="_blank"
              href="https://dev.to/said7388/build-an-awesome-github-developer-portfolio-54ka"
            >
              <p class="my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-500">
                Build an awesome GitHub developer portfolio.
              </p>
            </a>
            <p class="mb-2 text-sm text-[#16f2b3]">2 Min Read</p>
            <p class="text-sm lg:text-base text-[#d3d8e8] pb-3 lg:pb-6 line-clamp-3">
              In the software development world, it's crucial to effectively
              present your work alongside the code...
            </p>
          </div>
        </div>

        <div class="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group">
          <div class="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
            
          </div>
          <div class="p-2 sm:p-3 flex flex-col">
            <div class="flex justify-between items-center text-[#16f2b3] text-sm">
              <p>2 years ago</p>
              <div class="flex items-center gap-3">
                <p class="flex items-center gap-1">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"
                    ></path>
                  </svg>
                  <span>7</span>
                </p>
              </div>
            </div>
            <a
              target="_blank"
              href="https://dev.to/said7388/asynchronous-programming-in-javascript-4mep"
            >
              <p class="my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-500">
                Asynchronous programming in Javascript
              </p>
            </a>
            <p class="mb-2 text-sm text-[#16f2b3]">3 Min Read</p>
            <p class="text-sm lg:text-base text-[#d3d8e8] pb-3 lg:pb-6 line-clamp-3">
              JavaScript, being a single-threaded language, can only process one
              task at a time. This can result in...
            </p>
          </div>
        </div>

        <div class="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group">
          <div class="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
            
          </div>
          <div class="p-2 sm:p-3 flex flex-col">
            <div class="flex justify-between items-center text-[#16f2b3] text-sm">
              <p>9 months ago</p>
              <div class="flex items-center gap-3">
                <p class="flex items-center gap-1">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"
                    ></path>
                  </svg>
                  <span>5</span>
                </p>
              </div>
            </div>
            <a
              target="_blank"
              href="https://dev.to/said7388/scop-in-javascript-1fjc"
            >
              <p class="my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-500">
                Scop in Javascript.
              </p>
            </a>
            <p class="mb-2 text-sm text-[#16f2b3]">2 Min Read</p>
            <p class="text-sm lg:text-base text-[#d3d8e8] pb-3 lg:pb-6 line-clamp-3">
              JavaScript, renowned for its versatility, stands as a pivotal
              language in the realm of web...
            </p>
          </div>
        </div>

        <div class="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group">
          <div class="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
            
          </div>
          <div class="p-2 sm:p-3 flex flex-col">
            <div class="flex justify-between items-center text-[#16f2b3] text-sm">
              <p>2 years ago</p>
              <div class="flex items-center gap-3">
                <p class="flex items-center gap-1">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"
                    ></path>
                  </svg>
                  <span>16</span>
                </p>
              </div>
            </div>
            <a
              target="_blank"
              href="https://dev.to/said7388/git-cheatsheet-that-will-make-you-a-master-in-git-11l4"
            >
              <p class="my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-500">
                Git Cheatsheet that will make you a&nbsp;master in Git
              </p>
            </a>
            <p class="mb-2 text-sm text-[#16f2b3]">5 Min Read</p>
            <p class="text-sm lg:text-base text-[#d3d8e8] pb-3 lg:pb-6 line-clamp-3">
              Introduction to&nbsp;Git Git is a widely used version control
              system that allows developers to...
            </p>
          </div>
        </div>

        <div class="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group">
          <div class="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
           
          </div>
          <div class="p-2 sm:p-3 flex flex-col">
            <div class="flex justify-between items-center text-[#16f2b3] text-sm">
              <p>2 years ago</p>
              <div class="flex items-center gap-3">
                <p class="flex items-center gap-1">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"
                    ></path>
                  </svg>
                  <span>7</span>
                </p>
              </div>
            </div>
            <a
              target="_blank"
              href="https://dev.to/said7388/scop-in-javascript-with-example-2doe"
            >
              <p class="my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-500">
                Scop in Javascript with example
              </p>
            </a>
            <p class="mb-2 text-sm text-[#16f2b3]">2 Min Read</p>
            <p class="text-sm lg:text-base text-[#d3d8e8] pb-3 lg:pb-6 line-clamp-3">
              JavaScript is a powerful and versatile programming language that
              is widely used for web development....
            </p>
          </div>
        </div>
      </div>

      <div class="flex justify-center mt-5 lg:mt-12">
        <a
          class="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
          role="button"
          href="/blog"
        >
          <span>View More</span>
          <svg
            stroke="currentColor"
            fill="currentColor"
            stroke-width="0"
            viewBox="0 0 448 512"
            height="16"
            width="16"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z"></path>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Blog;
