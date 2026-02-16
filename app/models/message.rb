class Message < ApplicationRecord
  belongs_to :sender, class_name: "User", foreign_key: "sender_id"
  belongs_to :recipient, class_name: "User", foreign_key: "recipient_id"

  validate :recipient_not_sender

  def recipient_not_sender
    errors.add(:message, "Sender cannot be recipient")  if sender_id == recipient_id
  end
end
