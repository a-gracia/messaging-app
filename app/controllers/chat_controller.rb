class ChatController < ApplicationController
  before_action :authenticate_user!
  def index
    chats = Chat.joins(:chat_users).where(chat_users: { user_id: current_user.id })
    render json: chats, include: [ :users ]
  end

  def show
    chat = Chat.find(params[:id])

    if chat.users.include? current_user
      messages = Chat.find(params[:id]).messages
      render json: messages, include: [ :sender ]
    else
      render json: { error: "Unauthorized" }, status: :unprocessable_entity
    end
  end

  def new
    recipient = User.find(chat_params[:id])

    chat = current_user.chats.joins(:users).find_by(users: { email: recipient.email })

    if chat.nil?
      new_chat = Chat.new(name: "Chat")
      new_chat.users << current_user
      new_chat.users << recipient
      new_chat.save

      render json: new_chat
    else
      render json: chat
    end
  end

  def new_message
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

  def chat_params
    params.expect(chat: [ :id ])
  end
end
