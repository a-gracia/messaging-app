class ChatController < ApplicationController
  before_action :authenticate_user!
  def index
    chats = Chat.joins(:chat_users).where(chat_users: { user_id: current_user.id })
    render json: chats
  end

  def show
  end

  def new
  end

  def destroy
  end
end
