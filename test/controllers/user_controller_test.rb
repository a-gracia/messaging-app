require "test_helper"

class UserControllerTest < ActionDispatch::IntegrationTest
  test "should get me" do
    get user_me_url
    assert_response :success
  end
end
