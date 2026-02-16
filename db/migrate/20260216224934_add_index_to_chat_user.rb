class AddIndexToChatUser < ActiveRecord::Migration[8.1]
  def change
    add_index :chat_users, [ :chat_id, :user_id ], unique: true
  end
end
