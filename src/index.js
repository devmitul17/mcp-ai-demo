import express from 'express'
import clientcb from '../ai/client.js'

const app = express()
const port = 5000
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post("/mcpcb", async (req, res) => {
  console.time("Timer");
  const { message } = req.body
  try {
    if (!message) {
      res.json({ success: false, message: "message is undefined!" });
      return;
    }
    let data = undefined;
    data = await clientcb(message);
    if (data) {
      const content = (data.messages[data.messages.length - 1].content)
      console.log("\n\n\n", content, "\n\n\n")
      return res.json({ content, success: true });
    }
  } catch (error) {
    console.log('error:', error)
    res.status(500).json({ error: JSON.stringify(error) });
    return
  } finally {
    console.timeEnd("Timer");
  }
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
