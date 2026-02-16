require "test_helper"

class ChatControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get chat_index_url
    assert_response :success
  end

  test "should get show" do
    get chat_show_url
    assert_response :success
  end

  test "should get new" do
    get chat_new_url
    assert_response :success
  end

  test "should get destroy" do
    get chat_destroy_url
    assert_response :success
  end
end
