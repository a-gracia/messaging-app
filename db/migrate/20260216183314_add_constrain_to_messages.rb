class AddConstrainToMessages < ActiveRecord::Migration[8.1]
  def change
    add_check_constraint :messages, "sender_id <> recipient_id", name: "messages_sender_not_recipient"
  end
end
