import Message from "../models/Message.js";

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("A user connected", socket.id);
    socket.on("send_message", async (data) => {
      const message = await Message.create(data);
      socket.io(data.receiverId).emit("recieve_message", message);
    });
    socket.on("join", (userId) => {
      socket.join(userId);
    });
    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });
};

export default socketHandler;
