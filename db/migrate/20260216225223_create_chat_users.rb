class CreateChatUsers < ActiveRecord::Migration[8.1]
  def change
    create_table :chat_users do |t|
      t.timestamps
    end
  end
end
