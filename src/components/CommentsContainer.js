import React from 'react'
import { FaComments } from "react-icons/fa";

const CommentsContainer = () => {
    const commentsData = [
        {
          name: "Uttam Singhal",
          text: "Top-level comment 1",
          replies: [],
        },
        {
          name: "Uttam Singhal",
          text: "Top-level comment 2",
          replies: [
            {
              name: "Uttam Singhal",
              text: "Reply 2.1",
              replies: [
                {
                  name: "Uttam Singhal",
                  text: "Reply 2.1.1",
                  replies: [],
                },
                {
                  name: "Uttam Singhal",
                  text: "Reply 2.1.2",
                  replies: [
                    {
                        name: "Uttam Singhal",
                        text: "Top-level comment 2",
                        replies: [
                          {
                            name: "Uttam Singhal",
                            text: "Reply 2.1",
                            replies: [
                              {
                                name: "Uttam Singhal",
                                text: "Reply 2.1.1",
                                replies: [],
                              },
                              {
                                name: "Uttam Singhal",
                                text: "Reply 2.1.2",
                                replies: [],
                              },
                            ],
                          },
                          {
                            name: "Uttam Singhal",
                            text: "Reply 2.2",
                            replies: [],
                          },
                        ],
                      },
                  ],
                },
              ],
            },
            {
              name: "Uttam Singhal",
              text: "Reply 2.2",
              replies: [
                
              ],
            },
          ],
        },
        {
          name: "Uttam Singhal",
          text: "Top-level comment 3",
          replies: [],
        },
        {
          name: "Uttam Singhal",
          text: "Top-level comment 4",
          replies: [
            {
              name: "Uttam Singhal",
              text: "Reply 4.1",
              replies: [],
            },
          ],
        },
      ];
    const Comment=({data})=>{
        const {name,text} =data
        return <div className=' flex shadow-sm p-2 bg-gray-100 rounded mb-2'>
            <FaComments className='bg-black text-white h-10 w-10 rounded-full p-2'/>
            <div className='px-3 '>
                <p className='font-bold'> {name}</p>
                <p>{text}</p>
            </div>
        </div>
    }
const CommentsList=({comments})=>{

    return comments.map((comment,index)=>(
        <div key={index} className='ml-4'>
            <Comment data={comment}/>
            {comment.replies.length > 0 && (
          <div className="pl-5 border-l border-black">
            <CommentsList comments={comment.replies} />
          </div>)}
        </div>
    )
    )
    }
  return (
    <div className='m-5 p-2'> 
     <h1 className='text-2lx font-bold'> Comments: </h1> 
     <CommentsList comments={commentsData}/>
    </div>
  )
}

export default CommentsContainer
