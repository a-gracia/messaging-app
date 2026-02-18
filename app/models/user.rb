class User < ApplicationRecord
  has_many :sent_messages, class_name: "Message", foreign_key: "sender_id"

  has_many :chat_users
  has_many :chats, through: :chat_users

  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable
end
