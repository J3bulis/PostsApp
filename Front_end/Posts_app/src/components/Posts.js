import React from "react";

import { useState, useEffect } from "react";

import axios from "axios";

export default function Posts() {
  const [loading, setLoading] = useState(true);

  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = () => {
      setLoading(true);

      try {
        axios

          .get("http://localhost:3000/posts")

          .then((res) => {
            setData(res.data.posts);

            console.log(res.data.posts);
          })

          .catch((err) => console.log(err));
      } catch (error) {
        console.error(error.message);
      }

      setLoading(false);
    };

    fetchData();

    console.log(data);
  }, []);

  return (
    <div className="child-div">
      {!loading && (
        <div>
          <h2>Posts</h2>

          <br></br>

          <table border="1px">
            <thead>
              <tr>
                <th align="left">Title</th>

                <th align="left">Body</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td align="left">{item.title} </td>

                  <td align="left">{item.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
