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
  end

  def destroy
  end
end
