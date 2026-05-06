"use client"

import * as z from "zod"

const userSchema = z.object({
  name: z.string(),
})

export const Games = () => {
  const input = {
    name: "Mohammed",
  }

  const data = userSchema.parse(input)

  return (
    <div className="flex flex-col items-center gap-4">
      <h2>{data.name}</h2>
      <img
        src="https://dummyjson.com/icon/abc123/150"
        alt="Icon not found"
        width={150}
        height={150}
      />
    </div>
  )
}
