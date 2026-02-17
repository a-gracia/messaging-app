class ChatController < ApplicationController
  before_action :authenticate_user!
  def index
    chats = Chat.joins(:chat_users).where(chat_users: { user_id: current_user.id })
    render json: chats
  end

  def show
    chat = Chat.find(params[:id])

    if chat.users.include? current_user
      messages = Chat.find(params[:id]).messages
      render json: messages
    else
      render json: { error: "Unauthorized" }, status: :unprocessable_entity
    end
  end

  def new
    chat = Chat.find(params[:id])
    message = Message.new(message: message_params[:messageContent], sender: current_user)
    chat.messages << message
    chat.save

    render json: chat.messages
  end

  def destroy
  end

  private

  def message_params
    params.expect(chat: [ :messageContent ])
  end
end
