class MessageController < ApplicationController
  before_action :authenticate_user!
  def index
    chats_as_sender = Message.where(sender: current_user).pluck(:recipient_id)
    chats_as_recipient = Message.where(recipient: current_user).pluck(:sender_id)

    chats = (chats_as_recipient + chats_as_sender).uniq

    render json: chats
  end

  def show
  end

  def destroy
  end
end
