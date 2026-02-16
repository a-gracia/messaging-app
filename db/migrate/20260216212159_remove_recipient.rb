class RemoveRecipient < ActiveRecord::Migration[8.1]
  def change
    remove_column :messages, :recipient_id, :references
  end
end
