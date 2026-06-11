export default {

async fetch(request, env) {

if(request.method === "POST") {


    let body = await request.json();

    let question = body.question;


    // Call OpenAI API
    let result = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
            method: "POST",

            headers: {
                "Authorization":
                "Bearer " + env.OPENAI_KEY,

                "Content-Type":
                "application/json"
            },


            body: JSON.stringify({

                model: "gpt-4.1-mini",

                messages: [
                    {
                        role: "user",
                        content: question
                    }
                ]

            })
        }
    );


    let data = await result.json();


    let answer =
    data.choices[0].message.content;


    // Later save to D1 database


    return Response.json({
        answer: answer
    });

}


return new Response(
"AI Support API is running"
);

}

}